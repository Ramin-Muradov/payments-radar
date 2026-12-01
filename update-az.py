#!/usr/bin/env python3
"""Refresh az-data.js from the Central Bank of Azerbaijan when a new month has been published.

Downloads two spreadsheets (tables 4.5 and 4.6) linked on the bank's statistics page, checks that
the figures add up, and rewrites az-data.js. It changes nothing if there is no newer publication
or if anything looks wrong. Uses only the standard library.

    python3 update-az.py           update if the bank has published something newer
    python3 update-az.py --force   rebuild even if the publication date is unchanged
"""
import io
import json
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
import zipfile

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "az-data.js")
PAGE = "https://www.cbar.az/page-45/payment-system-indicators?language=az"
FILES = {
    # renamed by the bank on 30.11.2026 (before: "Debet və kredit kartları ilə aparılan əməliyyatlar")
    "4.5": "Rezident statistik vahidlərin emissiya etdiyi ödəniş kartları vasitəsilə aparılan əməliyyatlar",
    "4.6": "Ödəniş kartları və terminallardan istifadə göstəriciləri",
}
NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
REL = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"
LIMIT = 5_000_000  # bytes; the files are about 200 KB


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (payments-radar)"})
    with urllib.request.urlopen(request, timeout=90) as response:
        data = response.read(LIMIT + 1)
    if len(data) > LIMIT:
        raise ValueError("file is unexpectedly large: " + url)
    return data


def find_links(page):
    """Return {sheet: (url, 'YYYY-MM-DD')} from the statistics page."""
    anchors = re.findall(
        r'<a[^>]+href="(https://uploads\.cbar\.az/assets/[0-9a-f]+\.xlsx)"[^>]*>.*?<p>([^<]+)</p>', page, re.S
    )
    found = {}
    for sheet, title in FILES.items():
        for url, label in anchors:
            match = re.match(re.escape(title) + r"\s*\((\d{2})\.(\d{2})\.(\d{4})\)\s*$", label.strip())
            if match:
                day, month, year = match.groups()
                found[sheet] = (url, "%s-%s-%s" % (year, month, day))
        if sheet not in found:
            raise ValueError("link not found on the page: " + title)
    return found


def monthly(blob, sheet_name):
    """Return {'YYYY-MM': {column: number}} for one sheet."""
    book = zipfile.ZipFile(io.BytesIO(blob))
    shared = []
    if "xl/sharedStrings.xml" in book.namelist():
        for item in ET.fromstring(book.read("xl/sharedStrings.xml")).findall(NS + "si"):
            shared.append("".join(t.text or "" for t in item.iter(NS + "t")))
    rels = {r.get("Id"): r.get("Target") for r in ET.fromstring(book.read("xl/_rels/workbook.xml.rels"))}
    target = None
    for sheet in ET.fromstring(book.read("xl/workbook.xml")).find(NS + "sheets"):
        if sheet.get("name") == sheet_name:
            target = rels[sheet.get(REL)].lstrip("/")
    if target is None:
        raise ValueError("sheet %s is missing" % sheet_name)
    if not target.startswith("xl/"):
        target = "xl/" + target

    result, year = {}, None
    for row in ET.fromstring(book.read(target)).iter(NS + "row"):
        cells = {}
        for cell in row.findall(NS + "c"):
            value = cell.find(NS + "v")
            if value is None:
                continue
            text = shared[int(value.text)] if cell.get("t") == "s" else value.text
            try:
                cells[re.match(r"[A-Z]+", cell.get("r")).group()] = float(text)
            except ValueError:
                pass
        first = cells.get("A")
        if first is None:
            continue
        if first >= 2000:
            year = int(first)
        elif 1 <= first <= 12 and year and len(cells) > 3:
            result["%d-%02d" % (year, int(first))] = cells
    return result


def build(cards, usage):
    keys = sorted(cards)[-25:]
    if len(keys) != 25:
        raise ValueError("fewer than 25 months found")
    for before, after in zip(keys, keys[1:]):
        y, m = map(int, before.split("-"))
        if after != "%d-%02d" % (y + m // 12, m % 12 + 1):
            raise ValueError("months are not consecutive: %s %s" % (before, after))
    months = []
    for key in keys:
        row = cards[key]
        get = lambda column: row.get(column, 0.0)
        # table layout since 30.11.2026: K, M cash (ATM, POS); non-cash O ATM, Q POS, U internet and mobile,
        # AC self-service terminals; AE operations abroad; I everything. V-AA are parts of U, not added again.
        cash = get("K") + get("M")
        noncash = get("O") + get("Q") + get("U") + get("AC")
        if abs(cash + noncash + get("AE") - get("I")) >= 1.0:
            raise ValueError("parts do not add up to the total in " + key)
        month = {
            "m": key,
            "cards": round(get("B")), "contactless": round(get("C")), "credit": round(get("G")),
            "ecomV": round(get("U"), 1), "ecomN": round(get("T")),
            "posV": round(get("Q"), 1), "posN": round(get("P")),
            "othV": round(get("O") + get("AC"), 1), "othN": round(get("N") + get("AB")),
            "cashV": round(cash, 1),
            "perPos": round(usage[key]["C"], 4),
        }
        if min(month["cards"], month["ecomV"], month["posV"], month["posN"], month["ecomN"], month["perPos"]) <= 0:
            raise ValueError("a figure is empty or zero in " + key)
        months.append(month)
    return months


def current():
    text = open(OUT, encoding="utf-8").read()
    return json.loads(text.split("const AZDATA=", 1)[1].rstrip().rstrip(";"))


def main():
    old = current()
    links = find_links(fetch(PAGE).decode("utf-8", "replace"))
    published = max(date for _, date in links.values())
    if published <= old["updated"] and "--force" not in sys.argv:
        print("No new publication (bank: %s, site: %s)." % (published, old["updated"]))
        return
    months = build(monthly(fetch(links["4.5"][0]), "4.5"), monthly(fetch(links["4.6"][0]), "4.6"))
    if months[-1]["m"] < old["months"][-1]["m"]:
        raise ValueError("the downloaded files are older than what the site already shows")
    # months already on the site must come out almost the same: otherwise the table's columns have moved
    before = {m["m"]: m for m in old["months"]}
    moved = [(m["m"], k) for m in months if m["m"] in before for k, v in m.items()
             if k != "m" and abs(v - before[m["m"]][k]) > 0.05 * abs(before[m["m"]][k]) + 0.5]
    if len(moved) > 5:
        raise ValueError("%d earlier figures changed by more than 5%%, for example %s" % (len(moved), moved[:3]))
    with open(OUT, "w", encoding="utf-8") as out:
        out.write("/* Azərbaycan kart bazarı: Mərkəzi Bankın 4.5 və 4.6 cədvəlləri. Yalnız update-az.py yazır. */\n")
        out.write('const AZDATA=\n{"updated":%s,"months":[\n' % json.dumps(published))
        out.write(",\n".join(json.dumps(m, separators=(",", ":")) for m in months))
        out.write("\n]};\n")
    print("az-data.js updated: publication %s, latest month %s." % (published, months[-1]["m"]))


if __name__ == "__main__":
    try:
        main()
    except Exception as error:  # leave the file untouched and say why
        print("Card statistics were not updated: %s" % error, file=sys.stderr)
        sys.exit(1)

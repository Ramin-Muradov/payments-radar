/* Payments Radar: xəbərlər, planlar və əsas istiqamətlər.
   Bu faylda yalnız məlumat (JSON) ola bilər. Qaydalar: DAILY.md. Yoxlama: node check-data.js */
const DATA=
{
 "asOf": "2026-11-29",
 "window": {
  "from": "2026-10-29",
  "to": "2026-11-29"
 },
 "items": [
  {
   "id": "cashapp-occupi",
   "date": "2026-11-19",
   "co": "Cash App",
   "type": "wallet",
   "region": "na",
   "cat": "Satıcılar üçün xidmətlər",
   "short": "Cash App Pay kirayə ödənişlərində istifadəyə verilib",
   "title": "Occupi mülk idarəçiləri üçün Cash App Pay ilə kirayə və depozit ödənişini istifadəyə verib",
   "what": "Sakinlər müraciət haqqını, təminat depozitini və kirayəni Cash App hesabından ödəyə bilir.",
   "summary": "Mülk idarəçiləri depozitləri qanunun icazə verdiyi hallarda sakinin Cash App hesabına qaytara bilir. Kirayə ödənişlərində Occupi öz platforma haqqından imtina edib, sakinlər isə endirimli emal haqqı ödəyir. Xidmət Occupi müştərilərinə artıq əlçatandır.",
   "impact": "E-cüzdanın daimi ödənişlər, məsələn kirayə üçün istifadəsi bu seçimin gündəlik xərclərdə yerini gücləndirir.",
   "level": "İzləmə",
   "source": {
    "name": "Cash App-in press səhifəsi (Occupi açıqlaması)",
    "type": "Press-reliz",
    "url": "https://cash.app/press/occupi-offers-cash-app-pay-for-rent-and-housing-payments"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "klarna-visa-acceptance",
   "date": "2026-11-23",
   "co": "Klarna",
   "type": "other",
   "region": "global",
   "cat": "Onlayn ödəniş",
   "short": "Klarna Visa Acceptance Platform satıcılarına təqdim olunub",
   "title": "Klarna və Visa satıcılara Klarna ödəniş seçimini əlavə inteqrasiyasız təklif etmək imkanı yaradıb",
   "what": "Visa Acceptance Platform-dan istifadə edən satıcılar ABŞ, Kanada, Böyük Britaniya və Avropada kassada Klarna-nı təklif edə bilir.",
   "summary": "Satıcılar tam ödəniş, faizsiz hissə-hissə ödəniş və daha uzunmüddətli maliyyələşdirmə seçimlərini təklif edə bilir. Şirkətlərin məlumatına görə, ayrıca inteqrasiya qurmaq və ya saxlamaq tələb olunmur.",
   "impact": "Hissə-hissə ödənişin ödəniş platformasına birbaşa daxil edilməsi satıcılar üçün bu seçimi tətbiq etməyi asanlaşdırır. Bu, Birbank və M10 üçün oxşar tərəfdaşlıq modeli baxımından izlənə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Klarna-nın press-relizi və Digital Transactions",
    "type": "Xəbər nəşri",
    "url": "https://www.digitaltransactions.net/a-busy-klarna-announces-a-checkout-deal-with-visa/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "visa-fraud",
   "date": "2026-10-21",
   "co": "Visa",
   "type": "other",
   "region": "global",
   "cat": "Şirkətlərin ödənişləri",
   "ai": true,
   "short": "Visa korporativ ödənişlərdə nəzarəti gücləndirib",
   "title": "Visa korporativ kart ödənişlərinin təhlükəsizliyini artıran yeni həllər təqdim edib",
   "what": "Visa şirkətlərarası kart ödənişləri üçün üç yeni alət açıqlayıb: təchizatçının həqiqiliyinin yoxlanılması, virtual kartla ödəniş zamanı əlavə təsdiq və xərclərə limit qoyulması.",
   "summary": "Visa, həmçinin kartla ödəniş qəbul etməyə hazır olan təchizatçıları süni intellekt vasitəsilə müəyyən edən alətin yeni versiyasını təqdim edib. Əvvəlki versiya kartla ödənilə biləcək 600 milyard dollardan artıq potensial xərc aşkar edib. Xərc limiti aləti dəstəklənən ölkələrdə uyğun banklar üçün artıq əlçatandır. Digər iki alət hazırda sınaq mərhələsindədir və 2027-ci ildə hamının istifadəsinə veriləcəyi gözlənilir.",
   "impact": "Korporativ müştərilərə virtual kart təklif edilərsə, bu yanaşma fırıldaqçılığın qarşısının alınması üçün nümunə ola bilər.",
   "level": "Orta",
   "source": {
    "name": "Visa-nın xəbər mərkəzi",
    "type": "Şirkət açıqlaması",
    "url": "https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22866.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "visa-agent",
   "date": "2026-10-20",
   "co": "Visa",
   "type": "other",
   "region": "global",
   "cat": "Şirkətlərin ödənişləri",
   "ai": true,
   "short": "Visa süni intellektlə faktura ödənişini sınaqdan keçirir",
   "title": "Visa süni intellekt köməkçisinin fakturanı müstəqil ödədiyi sınağa başlayıb",
   "what": "Visa, BILL və Billtrust şirkətləri birlikdə real sınaq keçirir: şirkətin adından çıxış edən süni intellekt köməkçisi təchizatçının portalında fakturanı müstəqil şəkildə ödəyir.",
   "summary": "Sınaq real mühitdə aparılır və ödənişlər əvvəldən sona qədər icra olunur. Köməkçinin etibarlılığını yoxlamaq üçün Visa-nın xüsusi qaydalarından (Trusted Agent Protocol) və kart məlumatlarını əvəz edən təhlükəsiz kodlardan istifadə edilir.",
   "impact": "Gələcəkdə müştərilər ödənişləri proqrama həvalə edə biləcəklər. Bank üçün əsas sual budur: proqramın həqiqətən müştərinin adından hərəkət etdiyini necə təsdiqləmək olar?",
   "level": "Yüksək",
   "source": {
    "name": "Visa-nın xəbər mərkəzi (20 və 21 oktyabr açıqlamaları)",
    "type": "Şirkət açıqlaması",
    "url": "https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22866.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "visa-direct",
   "date": "2026-10-15",
   "co": "Visa",
   "type": "other",
   "region": "global",
   "cat": "Rəqəmsal valyutalar",
   "short": "Visa stablecoin ilə pul köçürməsinə başlayıb",
   "title": "Visa Direct xidmətində stablecoin ilə pul köçürməsi sınaq mərhələsindən real istifadəyə keçib",
   "what": "Visa-nın pul köçürmə xidməti stablecoin ilə işləməyə başlayıb: şirkətlər ölkələrarası ödənişlər üçün vəsaiti USDC stablecoin-i vasitəsilə, əvvəlcədən və demək olar ki, dərhal yerləşdirə bilirlər.",
   "summary": "Bu imkanı ilk olaraq Visa Direct-in tərəfdaşı Inyo Global tətbiq edib. Inyo pul köçürmə şirkətləri, fintex şirkətləri və banklarla əməkdaşlıq edir; onun platforması 180-dən çox ölkəyə yerli və beynəlxalq ödənişlər göndərir. Əvvəllər vəsaiti yalnız standart maliyyələşdirmə saatları çərçivəsində yerləşdirmək mümkün idi. Xidmətin əlçatanlığı müştərinin tələblərə uyğunluğundan və ölkədən asılıdır.",
   "impact": "Stablecoin vasitəsilə ölkələrarası köçürmələr gələcəkdə Birbank və M10 üçün tərəfdaşlıq imkanı yarada bilər. Bu sahə tənzimləmə baxımından da diqqətdə saxlanılmalıdır.",
   "level": "Orta",
   "source": {
    "name": "Visa-nın xəbər mərkəzi",
    "type": "Şirkət açıqlaması",
    "url": "https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22851.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "visa-onchain",
   "date": "2026-09-08",
   "co": "Visa",
   "type": "other",
   "region": "global",
   "cat": "Rəqəmsal valyutalar",
   "short": "Visa blokçeyn əsaslı kreditləşmə təqdim edib",
   "title": "Visa blokçeyn üzərində kreditləşmə üçün yeni yanaşma açıqlayıb",
   "what": "Visa stablecoin ilə işləyən kart proqramlarının və fintex şirkətlərinin dövriyyə krediti əldə etməsini asanlaşdıran yeni yanaşma açıqlayıb. Kredit blokçeyn (paylanmış rəqəmsal qeydiyyat sistemi) üzərində verilir.",
   "summary": "Visa-nın hesablaşma məlumatları müştərinin razılığı əsasında kredit verənlərə kart proqramlarını qiymətləndirməyə kömək edir. İlk nümunə Credit Coop şirkətidir: maliyyələşdirmə, girovun idarə edilməsi və borcun qaytarılması avtomatik həyata keçirilir. Visa-nın açıqlamasına görə, bu model 2023-cü ildən bəri 2,5 milyard dollardan artıq hesablaşmanı maliyyələşdirib və qaytarılmayan borc qeydə alınmayıb. Visa şəbəkəsində 160-dan çox stablecoin kart proqramı fəaliyyət göstərir.",
   "impact": "Blokçeyn əsaslı kreditləşmə hələ yeni sahədir. Bir Ekosistem üçün hazırda onu müşahidə etmək kifayətdir.",
   "level": "İzləmə",
   "source": {
    "name": "Visa-nın xəbər mərkəzi",
    "type": "Şirkət açıqlaması",
    "url": "https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22721.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "visa-a2a",
   "date": "2026-09-01",
   "co": "Visa",
   "type": "other",
   "region": "global",
   "cat": "Təhlükəsizlik xidmətləri",
   "short": "Visa fırıldaqçılığa qarşı xidmətini yeniləyib",
   "title": "Visa vəsait hesabdan çıxmazdan əvvəl fırıldaqçılığın qarşısını alan xidmətini yeniləyib",
   "what": "Visa banklara hesabdan hesaba köçürmələrdə fırıldaqçılığı vəsait hesabdan çıxmazdan əvvəl aşkar etməyə kömək edən “A2A Protect” xidmətini yeniləyib. Xidmətə vahid risk balı əlavə olunub.",
   "summary": "Bank xidmətə vahid inteqrasiya vasitəsilə qoşulur və hər xəbərdarlıqda əməliyyatın nəyə görə şübhəli sayıldığı sadə dildə izah edilir. Məlumat mübadiləsinə razılıq verən banklar yeni fırıldaqçılıq üsullarını və mütəşəkkil hücumları görə bilirlər. Visa-nın öz göstəricilərinə görə, xidmət 50%-dən çox əlavə fırıldaqçılıq halının qarşısını almağa və lazımsız xəbərdarlıqları 40%-dən çox azaltmağa kömək edir.",
   "impact": "Ani ödənişlərdə göndərilmiş vəsaiti geri qaytarmaq çətindir, buna görə köçürmədən əvvəlki yoxlama vacibdir. Bu mövzu Azərbaycanın Ani Ödənişlər Sistemi (AÖS) üçün də aktualdır.",
   "level": "Orta",
   "source": {
    "name": "Visa-nın xəbər mərkəzi",
    "type": "Şirkət açıqlaması",
    "url": "https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22696.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "mc-agent",
   "date": "2026-09-30",
   "co": "Mastercard",
   "type": "other",
   "region": "na",
   "cat": "Təhlükəsizlik xidmətləri",
   "ai": true,
   "short": "Mastercard süni intellektin başlatdığı ödənişləri tanıyan xidməti sınaqdan keçirir",
   "title": "Mastercard ödənişin süni intellekt tərəfindən edilməsi ehtimalını göstərən bal təqdim edib",
   "what": "Mastercard ödənişin insan tərəfindən deyil, süni intellekt köməkçisi tərəfindən başladılması ehtimalını qiymətləndirən yeni xidməti hazırda ABŞ-da sınaqdan keçirir.",
   "summary": "Bu, Mastercard-ın süni intellekt köməkçiləri ilə edilən ödənişlər üçün yaratdığı etibar sistemində (Agent Pay) yeni xidmətlərin birincisidir. Zaman keçdikcə davranış, satıcı riski, ödənişin xüsusiyyətləri, kart məlumatlarının riski və müştərinin alış ehtimalı kimi göstəricilər də əlavə ediləcək. Tərəfdaşlar Cloudflare (təhlükəsiz mühit) və Skyfire (köməkçinin kimliyinin yoxlanılması) şirkətləridir.",
   "impact": "Fırıldaqçılıqla mübarizə komandası üçün ödənişi insanın, yoxsa proqramın başlatdığını bilmək yeni və faydalı məlumat ola bilər.",
   "level": "Yüksək",
   "source": {
    "name": "Mastercard-ın investor səhifəsi",
    "type": "Şirkət açıqlaması",
    "url": "https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-Advances-Agentic-Commerce-With-New-Trust-and-Intelligence-Services/default.aspx"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "mc-wallet",
   "date": "2026-09-09",
   "co": "Mastercard",
   "type": "other",
   "region": "global",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Mastercard pul kisələrini birləşdirən xidmət yaradıb",
   "title": "Mastercard rəqəmsal pul kisələrinin qarşılıqlı işləməsi üçün “Wallet Pay” xidmətini istifadəyə verib",
   "what": "“Wallet Pay” müxtəlif ölkələrin rəqəmsal pul kisələrinin (telefondakı ödəniş tətbiqlərinin) təmassız ödənişdə, QR kodla və internetdə eyni qaydada işləməsinə imkan yaradır.",
   "summary": "Tərəfdaşlar arasında Alipay+ və ona qoşulmuş pul kisələri (AlipayHK, GCash, KakaoPay, TrueMoney), həmçinin Mercado Pago, MTN və TenPay Global var. Mastercard-ın açıqlamasına görə, dünyada 4,3 milyarddan çox insan rəqəmsal pul kisəsindən istifadə edir və 2030-cu ilədək bu göstəricinin 6 milyardı keçəcəyi gözlənilir.",
   "impact": "M10 kimi pul kisəsi tətbiqləri üçün başqa ölkələrin pul kisələri ilə qarşılıqlı işləmək gələcək inkişaf istiqaməti ola bilər.",
   "level": "Yüksək",
   "source": {
    "name": "Mastercard-ın investor səhifəsi",
    "type": "Şirkət açıqlaması",
    "url": "https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-Launches-Wallet-Pay-to-Scale-Digital-Wallets-Worldwide/default.aspx"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "mc-bvnk",
   "date": "2026-10-15",
   "co": "Mastercard",
   "type": "other",
   "region": "global",
   "cat": "Rəqəmsal valyutalar",
   "short": "Mastercard stablecoin platformasını istifadəyə verib",
   "title": "Mastercard və BVNK adi pulu və stablecoin-i birləşdirən platformanı istifadəyə verib",
   "what": "Mastercard və BVNK birgə “Global Money Platform” adlı platformanı istifadəyə verib. Banklar, fintex şirkətləri və müəssisələr öz brendləri altında həm adi pulun, həm də stablecoin-in saxlandığı hesablar təklif edə bilərlər.",
   "summary": "Platforma valyutanın dərhal mübadiləsinə, stablecoin ilə əlaqəli kartların buraxılmasına (130-dan çox ölkədə) və yerli bank ödənişlərinə imkan verir. İlk qoşulanlar arasında Nuvei, Marqeta, Ontop və Almond FinTech var. Platforma artıq BVNK vasitəsilə əlçatandır. Bu, Mastercard-ın 2026-cı ilin avqustunda BVNK-nı satın almasından sonra ilk böyük birgə həlldir.",
   "impact": "Korporativ müştərilərə adi pulu və stablecoin-i bir hesabda saxlamaq imkanının verilməsi gələcəkdə biznes bankçılığı üçün maraqlı ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Mastercard-ın investor səhifəsi",
    "type": "Şirkət açıqlaması",
    "url": "https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-and-BVNK-Launch-Global-Money-Platform-to-Power-a-Multi-Money-World/default.aspx"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "stripe-pay",
   "date": "2026-10-16",
   "co": "Stripe",
   "type": "other",
   "region": "global",
   "cat": "Rəqəmsal valyutalar",
   "short": "Stripe stablecoin ilə ödəniş imkanlarını genişləndirib",
   "title": "Stripe stablecoin vasitəsilə pul göndərmə və kart buraxılışı imkanlarını genişləndirib",
   "what": "Onlayn ödəniş şirkəti Stripe fintex şirkətlərinə 160 bazarda stablecoin ilə dərhal pul göndərmək imkanı təklif edir və stablecoin əsaslı kart buraxılışını Avropa İttifaqının 27 ölkəsində istifadəyə verir.",
   "summary": "Adi valyutada pul göndərmək 100-dən çox bazarda mümkündür. Stablecoin əsaslı kart buraxılışının əhatəsi 65-dən çox ölkəyə çatır, 2026-cı ilin sonunadək bu sayın 100-ə çatdırılması hədəflənir. Məsələn, Turo şirkəti bu xidmət vasitəsilə 160 milyon dollardan artıq ödəniş göndərib, uğurlu ödənişlərin payı 99,5% olub.",
   "impact": "Ölkələrarası dərhal pul göndərmə imkanı fərdi sahibkarlar və frilanserlər üçün Bir Ekosistemdə də nəzərdən keçirilə bilər.",
   "level": "Orta",
   "source": {
    "name": "Stripe bloqu",
    "type": "Şirkətin bloqu",
    "url": "https://stripe.com/blog/new-ways-for-fintechs-to-move-money-and-expand-globally"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "stripe-ousd",
   "date": "2026-09-30",
   "co": "Stripe",
   "type": "other",
   "region": "global",
   "cat": "Rəqəmsal valyutalar",
   "short": "Stripe OUSD stablecoin-ini əsas seçim kimi müəyyən edib",
   "title": "Stripe platformasında OUSD əsas stablecoin kimi müəyyən edilib",
   "what": "Stripe yeni OUSD stablecoin-ini istifadəyə verib və onu platformasında standart seçim kimi təyin edib. Digər stablecoin-lər də dəstəklənməyə davam edir.",
   "summary": "OUSD-ni Open Standard şirkəti buraxır. Onun təsisçiləri Coinbase, Mastercard, Shopify, Stripe və Visa-dır, şirkətin 200-dən çox şəbəkə tərəfdaşı var. Müəssisələr OUSD-dən Stripe-ın hesab, kart, pul göndərmə və ödəniş qəbulu xidmətlərində istifadə edə bilərlər. Buraxılış və geri qaytarma üçün haqq tutulmur, vəsaiti 100-dən çox ölkəyə göndərmək mümkündür. Stripe 22 oktyabr tarixli açıqlamasında OUSD dövriyyəsinin 800 milyon dollardan çox olduğunu bildirib.",
   "impact": "Böyük ödəniş platformasının əsas stablecoin seçməsi bu sahənin sürətlə gündəlik istifadəyə daxil olduğunu göstərir.",
   "level": "İzləmə",
   "source": {
    "name": "Stripe bloqu",
    "type": "Şirkətin bloqu",
    "url": "https://stripe.com/blog/ousd-now-live-on-stripe"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "pp-workday",
   "date": "2026-11-12",
   "co": "PayPal",
   "type": "wallet",
   "region": "na",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "PayPal maaşın birbaşa hesaba köçürülməsini təklif edir",
   "title": "PayPal əməkdaşlara maaşlarını birbaşa PayPal hesabına yönəltmək imkanı verib",
   "what": "Workday sistemindən istifadə edən ABŞ şirkətlərinin əməkdaşları maaşlarını PayPal hesabına yönəldə bilərlər. Vəsait hesaba iki günədək daha tez daxil ola bilər.",
   "summary": "Xidmət artıq aktivdir və işəgötürən üçün əlavə xərc yaratmır. PayPal Debit Mastercard kartı ilə seçilmiş kateqoriyada ayda 1000 dollaradək xərcin 5%-i geri qaytarılır.",
   "impact": "Maaşın rəqəmsal pul kisəsinə köçürülməsi M10 üçün korporativ müştərilərlə əməkdaşlıq ideyası ola bilər.",
   "level": "Orta",
   "source": {
    "name": "PayPal-ın xəbər mərkəzi",
    "type": "Şirkət açıqlaması",
    "url": "https://newsroom.paypal-corp.com/news"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "venmo-receipt",
   "date": "2026-11-09",
   "co": "PayPal",
   "type": "wallet",
   "region": "na",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "Venmo ortaq hesabı çek əsasında bölməyə imkan verir",
   "title": "Venmo çeki skan edərək ortaq hesabı məhsullar üzrə bölmək imkanı yaradıb",
   "what": "İstifadəçi çekin fotosunu çəkir və ya yükləyir, hər məhsulu müvafiq şəxsə təyin edir. Venmo vergi və xidmət haqqını hesablayaraq ödəniş sorğularını göndərir.",
   "summary": "Funksiya mərhələlərlə istifadəyə verilir; onun yaxın həftələrdə hamı üçün əlçatan olacağı bildirilir.",
   "impact": "Dostlar arasında hesabın bölüşdürülməsi gündəlik ehtiyacdır. Bu, M10 üçün sadə və faydalı funksiya ideyasıdır.",
   "level": "Orta",
   "source": {
    "name": "PayPal-ın xəbər mərkəzi",
    "type": "Şirkət açıqlaması",
    "url": "https://newsroom.paypal-corp.com/news"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "pp-enterprise",
   "date": "2026-10-23",
   "co": "PayPal",
   "type": "wallet",
   "region": "global",
   "cat": "Satıcılar üçün xidmətlər",
   "short": "PayPal biznes müştəriləri üçün yeni imkanlar əlavə edib",
   "title": "PayPal biznes müştəriləri üçün yeni ödəniş və təhlükəsizlik imkanları təqdim edib",
   "what": "PayPal-ın biznes xidmətlərinə (Braintree və Hyperwallet) yeni ödəniş üsulları, daha sürətli hesablaşma və fırıldaqçılığa qarşı yeni alət əlavə olunub.",
   "summary": "Əsas yeniliklər bunlardır: uyğun Visa kartlarına pul göndərilməsi; ABŞ-da ACH köçürmələri üzrə hesablaşmanın 1–2 gün tezləşməsi; Discover şəbəkəsinin təhlükəsiz kart kodlarının dəstəklənməsi; Twint, Bizum, PayU və Skrill kimi yerli ödəniş üsulları; Avropada SEPA Instant vasitəsilə ani pul göndərmə və alıcının adının yoxlanılması; ABŞ-da müştərinin özünün aktivləşdirdiyi, maşın təliminə əsaslanan fırıldaqçılıq yoxlaması (təxminən 100 risk göstəricisi).",
   "impact": "Pul göndərməzdən əvvəl alıcının adının yoxlanılması səhv köçürmələrin qarşısını alır. Bu, ani ödənişlər üzrə faydalı bank təcrübəsi nümunəsidir.",
   "level": "Orta",
   "source": {
    "name": "PayPal-ın yenilik qeydləri",
    "type": "Şirkət açıqlaması",
    "url": "https://www.paypal.com/us/brc/article/paypal-open-release-notes"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "pp-tuition",
   "date": "2026-08-19",
   "co": "PayPal",
   "type": "wallet",
   "region": "na",
   "cat": "Onlayn ödəniş",
   "short": "PayPal və Venmo ilə təhsil haqqı ödəmək mümkündür",
   "title": "PayPal və Venmo təhsil haqqı ödənişlərinə qoşulub",
   "what": "Tələbələr və onların ailələri təhsil haqqını təhsil müəssisəsinin öz ödəniş portalında PayPal və ya Venmo vasitəsilə ödəyə bilərlər.",
   "summary": "Xidmət üç portal tərəfdaşı (Illumia, Nelnet Campus Commerce və TouchNet) vasitəsilə qoşulub. Ödəniş bank hesabından, kartdan, yaxud PayPal və ya Venmo balansından edilə bilər. Xidmət Bellarmine, Butler, Kansas State, Michigan State və Texas Tech daxil olmaqla bir sıra təhsil müəssisələrində artıq işləyir.",
   "impact": "Təhsil və kommunal xidmətlər üzrə mövcud ödəniş portallarına yeni ödəniş üsulunun əlavə edilməsi Bir Ekosistem üçün inteqrasiya modeli ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "PayPal-ın xəbər mərkəzi",
    "type": "Şirkət açıqlaması",
    "url": "https://newsroom.paypal-corp.com/news"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "google-walmart",
   "date": "2026-08-21",
   "co": "Google",
   "type": "wallet",
   "region": "na",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Google Pay Walmart mağazalarında istifadəyə verilir",
   "title": "Walmart və Sam's Club mağazalarında Google Pay ilə təmassız ödəniş tətbiq edilir",
   "what": "Google açıqlayıb ki, Walmart və Sam's Club mağazalarında telefonu terminala yaxınlaşdırmaqla Google Pay ilə ödəniş etmək mümkün olacaq.",
   "summary": "Xidmət əvvəlcə seçilmiş mağazalarda tətbiq edilir. Plana görə, 2026-cı ilin sonunadək ABŞ-dakı bütün mağaza və klublarda, 2027-ci ilin ortasında isə yanacaqdoldurma məntəqələrində istifadəyə veriləcək.",
   "impact": "Böyük pərakəndə satış şəbəkəsinin telefonla ödənişi dəstəkləməsi bu üsulun nə qədər geniş yayıldığını göstərir.",
   "level": "İzləmə",
   "source": {
    "name": "Google bloqu",
    "type": "Şirkətin bloqu",
    "url": "https://blog.google/products-and-platforms/platforms/google-pay/tap-to-pay-google-pay-walmart/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "tencent",
   "date": "2026-11-05",
   "co": "Tencent",
   "type": "wallet",
   "region": "apac",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Tencent turistlər üçün ödəniş imkanlarını genişləndirib",
   "title": "Tencent xarici turistlərin Çində öz pul kisələrindən istifadə imkanlarını genişləndirib",
   "what": "Çinə səfər edən turistlər öz ölkələrinin pul kisəsi tətbiqindən çıxmadan yemək sifariş edə, taksi çağıra, təyyarə və qatar bileti ala bilirlər (“Pay in China 2.0”).",
   "summary": "Tencent-in ödəniş xidməti Weixin Pay 16 ölkə və regiondan 60-dan çox xarici pul kisəsi ilə əlaqələndirilib. Şirkətin məlumatına görə, Vyetnamın MoMo pul kisəsinin Çinə səfər edən istifadəçiləri üzrə gündəlik əməliyyatlar orta hesabla 290% artıb. Tencent, həmçinin Mastercard və UnionPay International ilə anlaşma memorandumu imzalayıb. Mənbə ödənişli press-relizdir, rəqəmlər şirkətin öz açıqlamasına əsaslanır.",
   "impact": "Səyahət edən müştərilər baxımından pul kisələrinin ölkələrarası işləməsi M10 üçün uzunmüddətli ideya ola bilər.",
   "level": "Orta",
   "source": {
    "name": "PR Newswire (Yahoo Finance, ödənişli press-reliz)",
    "type": "Press-reliz",
    "url": "https://finance.yahoo.com/technology/ai/articles/tencent-showcases-global-payment-connectivity-105600388.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "npci",
   "date": "2026-09-14",
   "co": "NPCI",
   "type": "other",
   "region": "apac",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "ai": true,
   "short": "Hindistanda UPI ilə təmassız ödəniş mümkün olub",
   "title": "Hindistanın UPI sistemində təmassız ödəniş və süni intellekt dəstəyi istifadəyə verilib",
   "what": "Hindistanın ani ödəniş sistemi UPI-ni idarə edən NPCI iki yenilik təqdim edib: telefonu terminala yaxınlaşdırmaqla ödəniş və süni intellekt əsaslı dəstək xidməti (MyUPI).",
   "summary": "Telefonla ödəniş üçün mobil internet tələb olunmur, terminalın bağlantısından istifadə edilir. Kiçik məbləğlərdə PIN kodu daxil etmək lazım deyil. MyUPI bütün banklar və tətbiqlər üzrə UPI əməliyyatlarını və avtomatik ödəniş icazələrini bir yerdə göstərir, şübhəli hallarda hesabdan vəsait silinməsinin dayandırılmasını istəməyə imkan verir və uyğun əməliyyatlarda vəsaiti avtomatik geri qaytarır.",
   "impact": "Bu addım Azərbaycanın Ani Ödənişlər Sistemi (AÖS) üçün oxşar köməkçi və təhlükəsizlik alətlərinə nümunə ola bilər. Bu, Birbank və M10 üçün də birbaşa müqayisə imkanı yaradır.",
   "level": "Yüksək",
   "source": {
    "name": "The Paypers (ödəniş sahəsi üzrə nəşr)",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/indias-npci-launches-nfc-based-upi-tap-pay-for-pos-payments"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "uz-applepay",
   "date": "2026-11-17",
   "co": "Octobank və Xalq Bank",
   "type": "bank",
   "region": "cis",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Özbəkistanın milli kartları Apple Pay-ə qoşulub",
   "title": "Özbəkistanda milli ödəniş sistemlərinin kartları ilk dəfə Apple Pay-ə əlavə edilə bilir",
   "what": "Octobank-ın Humo kartları və Xalq Bankın Uzcard kartları artıq Apple Pay-ə əlavə oluna bilir.",
   "summary": "Hazırkı mərhələdə yalnız bu iki bankın kartları əhatə olunur. Apple Pay Özbəkistanda 27 oktyabrda işə düşüb və başlanğıcda 8 yerli bankın Visa, 6 bankın Mastercard kartlarını dəstəkləyib.",
   "impact": "Milli kart sistemlərinin beynəlxalq pul kisələrinə qoşulması regionda izlənilməli təcrübədir.",
   "level": "Orta",
   "source": {
    "name": "Spot.uz",
    "type": "Xəbər nəşri",
    "url": "https://www.spot.uz/ru/2026/11/17/apple-pay-cards"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "tbc-uz-sme",
   "date": "2026-11-17",
   "co": "TBC Uzbekistan",
   "type": "bank",
   "region": "cis",
   "cat": "Şirkətlərin ödənişləri",
   "short": "TBC Uzbekistan sahibkarlar üçün kartlar təqdim edib",
   "title": "TBC Uzbekistan kiçik və orta sahibkarlıq subyektləri üçün biznes və korporativ kartlar buraxıb",
   "what": "Bank fərdi sahibkarlar üçün biznes kartları, hüquqi şəxslər üçün isə korporativ kartlar təqdim edib.",
   "summary": "Hər iki məhsul Visa Business Platinum səviyyəlidir və hər əməkdaş və hər əməliyyat növü üzrə limit qoymaq mümkündür. Kartlar 45 mindən çox biznesin qeydiyyatdan keçdiyi TBC Business platformasına daxildir.",
   "impact": "Əməkdaş və xərc növü üzrə limit imkanı biznes müştəriləri üçün nəzərdən keçirilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/tbc-uzbekistan-launches-business-and-corporate-cards-for-smes"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "tbc-ge-palm",
   "date": "2026-11-05",
   "co": "TBC Bank (Gürcüstan)",
   "type": "bank",
   "region": "cis",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Gürcüstanda ovucla ödəniş xidməti istifadəyə verilib",
   "title": "TBC Georgia mağazalarda ovuc içi ilə ödəniş xidmətini istifadəyə verib",
   "what": "Müştəri kart, telefon və ya nağd pul olmadan, ovucunu skanerə tutaraq ödəniş edə bilir.",
   "summary": "Qeydiyyat ovuc skaneri olan məkanda bir dəfə aparılır, sonra müştəri TBC mobil bankında QR kodu skan edib bağlanacaq hesabı seçir. Xidmət layihəyə qoşulmuş tərəfdaş məkanlarda işləyir.",
   "impact": "Biometrik ödəniş regionda artıq tətbiq olunur. Bu, Birbank üçün pilot layihə ideyası ola bilər.",
   "level": "Orta",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/tbc-georgia-launches-palm-payments-for-in-store-purchases"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "tbc-uz-uzcard",
   "date": "2026-09-24",
   "co": "TBC Uzbekistan",
   "type": "bank",
   "region": "cis",
   "cat": "Kartlar",
   "short": "TBC Uzbekistan debet kartının Uzcard versiyasını buraxıb",
   "title": "TBC Uzbekistan TBC Salom debet kartının Uzcard versiyasını təqdim edib",
   "what": "Bank populyar debet kartını yerli Uzcard ödəniş sistemində də buraxmağa başlayıb.",
   "summary": "İlkin mərhələdə 1 milyonadək əlavə kart hədəflənir. 30 iyun 2026-cı il tarixinə aktiv TBC Salom kartlarının sayı 1,2 milyon olub. Yeni kart sahiblərinə ilk ayda hər alışdan 5% keşbek verilir.",
   "impact": "Yerli ödəniş sistemi ilə kart buraxılışını sürətləndirmək regionda tətbiq olunan strategiyadır.",
   "level": "İzləmə",
   "source": {
    "name": "FinTech Global",
    "type": "Xəbər nəşri",
    "url": "https://fintech.global/2026/09/24/tbc-bank-uzbekistan-targets-1m-cards-with-uzcard/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "eurasian-qr",
   "date": "2026-09-14",
   "co": "Eurasian Bank",
   "type": "bank",
   "region": "cis",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Qazaxıstanda vahid banklararası QR xidməti işə düşür",
   "title": "Eurasian Bank müştəriləri Qazaxıstanın vahid banklararası QR xidməti ilə ödəniş edə bilirlər",
   "what": "Bankın müştəriləri istənilən bankın QR kodu ilə ödəniş etməyə imkan verən yeni banklararası xidmətdən istifadə edə bilirlər.",
   "summary": "Bir əməliyyatın yuxarı həddi 2,5 milyon tengedir. Hər alışdan 1% keşbek verilir (Kaspi QR ilə birlikdə ayda 30 min tengeyədək). Telefon nömrəsi ilə istənilən Qazaxıstan bankına köçürmə pulsuzdur. Xidmət mərhələlərlə bütün ölkəyə yayılır.",
   "impact": "Vahid milli QR modeli Azərbaycanda QR ödənişlərinin inkişafı üçün müqayisə nümunəsidir.",
   "level": "Orta",
   "source": {
    "name": "Eurasian Bank-ın press-relizi",
    "type": "Şirkət açıqlaması",
    "url": "https://eubank.kz/en/press-releases/eurasian-bank-customers-can-pay-via-unified-qr-kazakhstans-new-interbank-payment-service-14-09-2026"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "abb-pay",
   "date": "2026-09-10",
   "co": "ABB",
   "type": "bank",
   "region": "cis",
   "cat": "Onlayn ödəniş",
   "short": "ABB onlayn alışlar üçün “ABB Pay” təqdim edib",
   "title": "ABB onlayn alışlarda kart məlumatı daxil etmədən ödəniş üçün “ABB Pay”i istifadəyə verib",
   "what": "Müştərilər onlayn mağazalarda kart məlumatlarını yenidən daxil etmədən ABB tətbiqi vasitəsilə ödəniş edə bilirlər.",
   "summary": "Xidmət Payriff vasitəsilə 20-dən çox onlayn mağazada işləyir. Ödənişi tətbiqdə dinamik QR kodu skan etməklə, tətbiq keçidi ilə və ya bildirişlə təsdiqləmək olar. Xidmətin digər fintex şirkətlərində də tətbiq ediləcəyi bildirilir.",
   "impact": "Bu, yerli rəqibin birbaşa addımıdır. M10 və Birbank üçün onlayn ödəniş təcrübəsini müqayisə etmək vacibdir.",
   "level": "Yüksək",
   "source": {
    "name": "Banker.az",
    "type": "Xəbər nəşri",
    "url": "https://banker.az/abb-pay-l%C9%99-yeni-r%C9%99q%C9%99msal-od%C9%99nis-dovru-baslandi-2/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "jpm-ai",
   "date": "2026-11-17",
   "co": "JPMorgan",
   "type": "bank",
   "region": "na",
   "cat": "Şirkətlərin ödənişləri",
   "ai": true,
   "short": "JPMorgan süni intellektlə valyuta əməliyyatını sınaqdan keçirib",
   "title": "JPMorgan və Hyundai Card süni intellekt agentinin xəzinədarlıq əməliyyatı apardığı sınağı tamamlayıb",
   "what": "Hyundai Card-ın süni intellekt agenti insan müdaxiləsi olmadan valyuta əməliyyatı sorğusu göndərib (simulyasiya).",
   "summary": "Agentlər əvvəlcədən müəyyən edilmiş limitlər daxilində işləyir. JPMorgan-ın məlumatına görə, Kinexys blokçeyn platforması avqust ayınadək 4 trilyon dollardan artıq həcmdə əməliyyat emal edib. Bir neçə agentin iştirakı ilə daha mürəkkəb mərhələ 2027-ci ilin birinci yarısında planlaşdırılır.",
   "impact": "Korporativ xəzinədarlıq əməliyyatlarında süni intellekt agentləri uzunmüddətli perspektivdə izlənməlidir.",
   "level": "İzləmə",
   "source": {
    "name": "CNBC",
    "type": "Xəbər nəşri",
    "url": "https://www.cnbc.com/2026/11/18/jpmorgan-hyundai-card-ai-agents-payments.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "revolut-uber",
   "date": "2026-11-13",
   "co": "Revolut",
   "type": "bank",
   "region": "eu",
   "cat": "Onlayn ödəniş",
   "short": "Revolut Pay Uber tətbiqinə əlavə olunub",
   "title": "Revolut Pay Uber tətbiqində hesabdan hesaba ödəniş seçimi kimi əlavə edilib",
   "what": "Böyük Britaniya və Avropada Uber istifadəçiləri kartsız, bank hesabından birbaşa ödəyə bilirlər.",
   "summary": "Xidmət 5 milyondan çox ortaq istifadəçi üçün əlçatandır və ödəniş Revolut tətbiqində biometrik üsulla təsdiqlənir. Revolut-un məlumatına görə, ödənişlərin orta təsdiq faizi 98,5%-dir.",
   "impact": "Hesabdan hesaba ödənişin böyük tətbiqlərə inteqrasiyası taksi və çatdırılma tərəfdaşlıqları üçün nümunədir.",
   "level": "Orta",
   "source": {
    "name": "FinTech Global",
    "type": "Xəbər nəşri",
    "url": "https://fintech.global/2026/11/13/uber-adds-revolut-pay-as-a2a-payments-push-into-mobility/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "adib-egp",
   "date": "2026-11-05",
   "co": "ADIB",
   "type": "bank",
   "region": "tme",
   "cat": "Pul köçürmələri",
   "short": "ADIB Misirə 24/7 ani köçürmə təqdim edib",
   "title": "Abu Dhabi Islamic Bank Visa Direct vasitəsilə Misirə real vaxt rejimində köçürmə imkanı yaradıb",
   "what": "Müştərilər ADIB tətbiqindən Misir funtu ilə Misirdəki bank hesablarına istənilən vaxt pul göndərə bilirlər.",
   "summary": "Köçürmələr istirahət və bayram günlərində də həyata keçirilir. Xidmət 2025-ci ilin avqustunda Visa ilə birgə yaradılmış ADIB Remit-in tərkib hissəsidir.",
   "impact": "Əsas əmək miqrasiyası marşrutlarında ani köçürmə xidməti M10 üçün imkan sahəsidir.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/adib-launches-real-time-egp-transfers-to-egypt-via-visa-direct"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "hsbc-redcoin",
   "date": "2026-10-23",
   "co": "HSBC",
   "type": "bank",
   "region": "apac",
   "cat": "Rəqəmsal valyutalar",
   "short": "HSBC öz stablecoin-ini buraxıb",
   "title": "HSBC Honq Konq dolları əsaslı HSBC RedCoin stablecoin-ini gündəlik ödənişlər üçün istifadəyə verib",
   "what": "Müştərilər bankın buraxdığı stablecoin-i PayMe pul kisəsində dostlarına göndərə və onunla mağazalarda ödəniş edə bilirlər.",
   "summary": "RedCoin Honq Konq Pul İdarəsi tərəfindən lisenziyalaşdırılıb. 100 mindən çox ticarət nöqtəsində ödəniş mümkündür. 2026-cı ilin sonunadək stablecoin pul kisəsinin HSBC-nin mobil bankçılıq tətbiqinə də əlavə edilməsi planlaşdırılır.",
   "impact": "Bankların öz stablecoin-ini buraxması tənzimləmə baxımından diqqətlə izlənməlidir.",
   "level": "İzləmə",
   "source": {
    "name": "PYMNTS",
    "type": "Xəbər nəşri",
    "url": "https://www.pymnts.com/blockchain/2026/hsbc-launches-hong-kong-dollar-stablecoin-for-everyday-payments/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "danske-ai",
   "date": "2026-09-21",
   "co": "Danske Bank",
   "type": "bank",
   "region": "eu",
   "cat": "Onlayn ödəniş",
   "ai": true,
   "short": "Danimarkada süni intellekt agenti ilk ödənişi edib",
   "title": "Danske Bank və Mastercard Danimarkada süni intellekt agentinin ilk ödənişini həyata keçirib",
   "what": "Süni intellekt agenti istehlakçının adından qəhvə dequstasiyasını sifariş edib və Danske Bank-ın Mastercard kartı ilə ödəyib.",
   "summary": "Əməliyyat Mastercard Agent Pay üzərində aparılıb, Mastercard Payment Passkeys ilə təsdiqlənib. Mastercard bundan əvvəl 2026-cı ildə Ukrayna, Moldova və Niderlandda oxşar əməliyyatlar həyata keçirib.",
   "impact": "Birbank üçün Mastercard ilə oxşar süni intellekt ödənişi pilotu müzakirə oluna bilər.",
   "level": "Orta",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/mastercard-and-danske-bank-complete-denmarks-first-ai-agent-payment"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "nu-global",
   "date": "2026-09-11",
   "co": "Nubank",
   "type": "bank",
   "region": "na",
   "cat": "Rəqəmsal valyutalar",
   "short": "Nubank ABŞ-da bank xidmətlərini və stablecoin hesabını istifadəyə verib",
   "title": "Nubank ABŞ-da bank xidmətlərini və stablecoin əsaslı “Nu Global” hesabını istifadəyə verib",
   "what": "Braziliyanın rəqəmsal bankı ABŞ-da hesab və kart, həmçinin dollar və avro stablecoin-ləri ilə işləyən beynəlxalq hesab təqdim edib.",
   "summary": "ABŞ hesabı illik 3,50% gəlir verir, kredit kartı üçün illik haqq tutulmur və 1,5% keşbek verilir. Nu Global vəsaiti USDC və ya EURC-yə çevirir və 35-dən çox ölkəyə komissiyasız köçürmə təklif edir.",
   "impact": "Gəlirli xarici valyuta hesabı və komissiyasız köçürmə modeli uzunmüddətli ideya kimi izlənə bilər.",
   "level": "Orta",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/fintech/news/nu-launches-banking-services-in-the-us-unveils-nu-global-account"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "bank-consortium",
   "date": "2026-09-03",
   "co": "21 maliyyə qurumu",
   "type": "bank",
   "region": "global",
   "cat": "Rəqəmsal valyutalar",
   "short": "21 maliyyə qurumu ortaq stablecoin hazırlayır",
   "title": "21 böyük maliyyə qurumu tənzimlənən ABŞ dolları stablecoin-i buraxmaq üçün ortaq şirkət planlaşdırır",
   "what": "Bank of America, Citi, Goldman Sachs, Deutsche Bank, UBS, Santander və MUFG-nun da daxil olduğu qrup ortaq stablecoin buraxmağa hazırlaşır.",
   "summary": "Təşəbbüsün əsasını 2025-ci ilin oktyabrında on bankın açıqladığı model təşkil edir. Stablecoin-in ABŞ-ın GENIUS Qanununa və Avropanın MiCA qaydalarına uyğun olacağı bildirilir. Buraxılışın 2027-ci ilin birinci yarısında həyata keçirilməsi hədəflənir.",
   "impact": "Böyük bankların birgə stablecoin-i beynəlxalq ödəniş bazarını dəyişə bilər. İzləmək lazımdır.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/crypto-web3-and-cbdc/news/21-financial-firms-plan-regulated-usd-stablecoin-for-2027"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "paycell-sticker",
   "date": "2026-09-11",
   "co": "Paycell (Turkcell)",
   "type": "wallet",
   "region": "tme",
   "cat": "Kartlar",
   "short": "Paycell telefona yapışdırılan təmassız kart təqdim edib",
   "title": "Turkcell-in Paycell pul kisəsi telefona yapışdırılan təmassız kart təqdim edib",
   "what": "İstifadəçilər telefonun arxasına yapışdırılan kartla təmassız ödəniş edə bilirlər.",
   "summary": "Kart təmassız terminallarda və internetdə işləyir, bank və ya kredit kartından doldurulur. Başlanğıc kampaniyasında 250 lirə və daha çox məbləğdə xərcə görə 50 lirə keşbek verilib.",
   "impact": "Sadə fiziki ödəniş aksesuarı gənc istifadəçilər üçün M10 məhsulu ideyası ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Sabah",
    "type": "Xəbər nəşri",
    "url": "https://www.sabah.com.tr/teknoloji/2026/09/11/paycell-sticker-kart-ile-tanisin-temassiz-odemeler-artik-daha-hizli"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "paypay-link",
   "date": "2026-11-11",
   "co": "PayPay",
   "type": "wallet",
   "region": "apac",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "PayPay bank hesabından yalnız çatışmayan məbləği götürür",
   "title": "PayPay bank hesabından yalnız çatışmayan məbləği avtomatik doldurmaqla ödəniş imkanı yaradıb",
   "what": "Pul PayPay Bank hesabında qalır, ödəniş zamanı yalnız çatışmayan hissə avtomatik əlavə olunur.",
   "summary": "Çatışmayan məbləğ 1 yenlik addımlarla doldurulur, xidmətə altı toxunuşla qoşulmaq olur. İstifadə olunmayan vəsait gündə bir dəfə pulsuz banka qaytarılır. Əmanət üzrə ümumilikdə 0,8%-dək gəlir hesablanır.",
   "impact": "Pul kisəsini bank hesabı ilə avtomatik balanslaşdırmaq M10 və Birbank arasında birgə funksiya ideyasıdır.",
   "level": "Orta",
   "source": {
    "name": "PayPay-in press-relizi",
    "type": "Şirkət açıqlaması",
    "url": "https://about.paypay.ne.jp/en/pr/20261111/01/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "wero-ecom",
   "date": "2026-10-26",
   "co": "Wero",
   "type": "wallet",
   "region": "eu",
   "cat": "Onlayn ödəniş",
   "short": "Avropanın Wero pul kisəsi onlayn ticarətə başlayıb",
   "title": "Avropa banklararası Wero pul kisəsi Niderlandda onlayn ödənişləri işə salıb",
   "what": "Wero Niderlandın iştirakçı bankları ilə birlikdə onlayn mağazalarda ödəniş vasitəsi kimi istifadəyə verilib.",
   "summary": "ABN AMRO, ING, Rabobank, bunq və Revolut qoşulub. Belçika, Fransa, Almaniya və Lüksemburqda dostlar arasında köçürmə 60 milyon istifadəçi üçün işləyir. Niderlandda iDEAL sistemindən Wero-ya keçid 2027-ci ilin sonunadək tamamlanacaq.",
   "impact": "Bankların ortaq pul kisəsi yaratması milli və regional ödəniş strategiyaları üçün nümunədir.",
   "level": "Orta",
   "source": {
    "name": "Wero-nun rəsmi səhifəsi",
    "type": "Şirkət açıqlaması",
    "url": "https://wero-wallet.eu/nl-en/news/wero-ecommerce-netherlands"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "cashapp-es",
   "date": "2026-09-30",
   "co": "Cash App",
   "type": "wallet",
   "region": "na",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "Cash App ispan dilini əlavə edir",
   "title": "Cash App tətbiqinin ispan dilində versiyasını istifadəçilərə yayır",
   "what": "Tətbiq ispan dilində də istifadəyə verilir.",
   "summary": "Bir milyondan çox aylıq aktiv istifadəçinin cihazında ispan dili seçilib. İlk versiyanın imkanları ingilis dilindəki versiyadan daha məhdud ola bilər. Daha geniş əlçatanlıq ilin sonunadək gözlənilir.",
   "impact": "Çoxdillilik xarici istifadəçilərin cəlbi üçün sadə, lakin təsirli addımdır.",
   "level": "İzləmə",
   "source": {
    "name": "Cash App-in xəbər səhifəsi",
    "type": "Şirkət açıqlaması",
    "url": "https://cash.app/press/cash-app-spanish-rolling-out-customers"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "phonepe-visa",
   "date": "2026-09-11",
   "co": "PhonePe",
   "type": "wallet",
   "region": "apac",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "PhonePe və Visa kartsız ödəniş funksiyaları təqdim edib",
   "title": "PhonePe və Visa üç yeni kartsız ödəniş funksiyası təqdim edib",
   "what": "Hindistanda PhonePe istifadəçiləri telefonla təmassız ödəniş və xaricdə QR ilə ödəniş imkanı əldə edirlər.",
   "summary": "Android-də tokenləşdirilmiş Visa kartı ilə telefonu toxundurmaqla ödəniş mərhələlərlə istifadəyə verilir. Visa QR kodları ilə Sinqapur, Tailand, Yaponiya və Cənubi Koreya da daxil olmaqla 14 bazarda ödəniş mümkündür. Kiçik satıcılar ayrıca terminal olmadan smartfonla kart qəbul edə bilirlər.",
   "impact": "Telefonu terminala çevirmək və xaricdə QR ödənişi M10 üçün ideya mənbəyidir.",
   "level": "Orta",
   "source": {
    "name": "MediaNama",
    "type": "Xəbər nəşri",
    "url": "https://www.medianama.com/2026/09/223-agentic-ai-products-fintechs-gff-2026/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "amazon-pay-ai",
   "date": "2026-09-11",
   "co": "Amazon Pay",
   "type": "wallet",
   "region": "apac",
   "cat": "E-cüzdan və tətbiq imkanları",
   "ai": true,
   "short": "Amazon Pay süni intellektlə UPI ödənişi təqdim edib",
   "title": "Amazon Pay süni intellekt agentlərinin UPI ilə ödəniş etməsinə imkan verən ağıllı pul kisəsi təqdim edib",
   "what": "Hindistanda süni intellekt agentləri istifadəçinin adından UPI ödənişi edə bilir.",
   "summary": "Biometrik təsdiq və internetsiz toxundurmaqla ödəniş də əlavə olunub. Hazırda agent ödənişləri yalnız təyyarə bileti sifarişində işləyir. Xidmətin sonradan digər satıcıları da əhatə edəcəyi bildirilib.",
   "impact": "Süni intellekt ödənişlərinin dar bir ssenaridən başlaması pilot üçün əməli yanaşmadır.",
   "level": "İzləmə",
   "source": {
    "name": "MediaNama",
    "type": "Xəbər nəşri",
    "url": "https://www.medianama.com/2026/09/223-agentic-ai-products-fintechs-gff-2026/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "alipay-ai",
   "date": "2026-09-11",
   "co": "Alipay",
   "type": "wallet",
   "region": "apac",
   "cat": "E-cüzdan və tətbiq imkanları",
   "ai": true,
   "short": "Alipay süni intellektli pul kisəsi agenti hazırlayır",
   "title": "Alipay etibarlı süni intellekt ödənişləri üçün pul kisəsi agentini istifadəyə verəcəyini açıqlayıb",
   "what": "Alipay Şanxayda keçirilən tədbirdə süni intellektli pul kisəsi agentini elan edib.",
   "summary": "Agentin avtomatik təkrarlanan alışları, köməkçi vasitəsilə alışı və rezervasiyanı dəstəkləyəcəyi bildirilir. İstifadəyə veriləcəyi tarix açıqlanmayıb.",
   "impact": "Süni intellektli pul kisəsi funksiyaları M10 yol xəritəsində uzunmüddətli ideya ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "TechNode",
    "type": "Xəbər nəşri",
    "url": "https://technode.com/2026/09/11/alipay-to-launch-an-ai-wallet-agent-for-trusted-ai-payments/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "picpay-claude",
   "date": "2026-09-04",
   "co": "PicPay",
   "type": "wallet",
   "region": "latam",
   "cat": "E-cüzdan və tətbiq imkanları",
   "ai": true,
   "short": "PicPay hesab suallarını süni intellektlə cavablandırır",
   "title": "Braziliyanın PicPay xidməti bank sualları üçün Claude süni intellekti ilə inteqrasiya qurub",
   "what": "İstifadəçilər balans, hesab-fakturalar, Pix kontaktları və kart çıxarışı barədə süni intellektdən məlumat ala bilirlər.",
   "summary": "Xidmət pulsuzdur, ilkin istifadəçi siyahısı ilə mərhələlərlə yayılır və yalnız məlumat verir, əməliyyat aparmır.",
   "impact": "Yalnız məlumat verən süni intellekt köməkçisi Birbank və M10 üçün aşağı riskli ilk addım ola bilər.",
   "level": "Orta",
   "source": {
    "name": "PYMNTS",
    "type": "Xəbər nəşri",
    "url": "https://www.pymnts.com/news/artificial-intelligence/2026/picpay-launches-anthropic-claude-integration-for-banking-inquiries/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "samsung-visa-qr",
   "date": "2026-11-16",
   "co": "Samsung Wallet",
   "type": "wallet",
   "region": "apac",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Samsung Wallet-də QR ilə ödəniş başlayıb",
   "title": "Visa və Samsung Asiya-Sakit okean regionunda Samsung Wallet ilə QR ödənişini təqdim edib",
   "what": "Samsung Wallet istifadəçiləri QR kodu skan etməklə müxtəlif ölkələrdə ödəniş edə bilirlər.",
   "summary": "İlk bazarlar Avstraliya və Sinqapurdur. Xidmət Alipay+, VNPay və Octopus da daxil olmaqla bir sıra QR şəbəkələrində işləyir. Növbəti rüblərdə yeni ölkələr əlavə olunacaq.",
   "impact": "Pul kisəsinin xarici QR şəbəkələrinə qoşulması səyahət edən müştərilər üçün dəyərlidir.",
   "level": "Orta",
   "source": {
    "name": "PR Newswire (The Manila Times)",
    "type": "Press-reliz",
    "url": "https://www.manilatimes.net/2026/11/16/tmt-newswire/pr-newswire/visa-and-samsung-bring-scan-to-pay-to-mobile-devices-across-asia-pacific-with-samsung-wallet/2470457"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "nexi-deuro",
   "date": "2026-11-20",
   "co": "Nexi",
   "type": "other",
   "region": "eu",
   "cat": "Rəqəmsal valyutalar",
   "short": "İtaliyada rəqəmsal avro infrastrukturu qurulur",
   "title": "BANCOMAT və CBI Nexi-nin texnoloji tərəfdaşlığı ilə rəqəmsal avro infrastrukturu üçün memorandum imzalayıb",
   "what": "İtaliyada bank və ödəniş qurumları rəqəmsal avro üçün texniki infrastrukturu birgə qurmağa razılaşıb.",
   "summary": "Texniki həlli Nexi hazırlayır, Intesa Sanpaolo və Poste Italiane layihədə iştirak edir. BANCOMAT ildə 2,7 milyarddan çox əməliyyat emal edir.",
   "impact": "Mərkəzi bank rəqəmsal valyutası üzrə infrastruktur hazırlığı uzunmüddətli perspektivdə izlənməlidir.",
   "level": "İzləmə",
   "source": {
    "name": "Nexi Group-un press-relizi",
    "type": "Şirkət açıqlaması",
    "url": "https://www.nexigroup.com/content/dam/corp/downloads/media/press-release/2026/2026-11-20-pr-CBI_Bancomat_Nexi_ENG.pdf"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "visa-agentic-eu",
   "date": "2026-11-18",
   "co": "Visa",
   "type": "other",
   "region": "eu",
   "cat": "Satıcılar üçün xidmətlər",
   "ai": true,
   "short": "Visa süni intellekt ticarətinə hazırlıq proqramını Avropada genişləndirib",
   "title": "Visa “Agentic Ready” proqramını Avropada satıcılara və ödəniş provayderlərinə genişləndirib",
   "what": "Satıcılar və ödəniş şirkətləri süni intellekt agentlərinin alışlarını qəbul etməyə hazırlaşırlar.",
   "summary": "85-dən çox iştirakçı qoşulub, o cümlədən Adyen, Checkout.com, PayPal, Stripe və Worldline. Əvvəlki mərhələdə 40-dan çox Avropa emitenti iştirak edib. 2027-ci il ərzində yeni iştirakçılar gözlənilir.",
   "impact": "Süni intellekt ödənişlərinə hazırlıq proqramlarına qoşulmaq imkanı Visa ilə müzakirə oluna bilər.",
   "level": "Orta",
   "source": {
    "name": "Visa-nın press-relizi (Mynewsdesk)",
    "type": "Şirkət açıqlaması",
    "url": "https://www.mynewsdesk.com/uk/visa/pressreleases/visa-expands-agentic-ready-to-help-scale-trusted-ai-commerce-across-europe-3478924"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "mc-accept",
   "date": "2026-11-16",
   "co": "Mastercard",
   "type": "other",
   "region": "global",
   "cat": "Satıcılar üçün xidmətlər",
   "short": "Debet kartı sahibləri bank tətbiqində ödəniş qəbul edə biləcək",
   "title": "Mastercard debet kartı sahiblərinə bank tətbiqi ilə ödəniş qəbul etmək imkanı verən “Mastercard Accept”i təqdim edib",
   "what": "Kart sahibi bank tətbiqində məbləği daxil edir, ödəyən isə telefonunu toxundurur və ya QR kodu skan edir.",
   "summary": "18-dək tərəfdaş açıqlanıb, o cümlədən areeba, BAC Latam, Equity Bank və Network International. İlkin diqqət Asiya-Sakit okean, Latın Amerikası, Yaxın Şərq və Afrikaya yönəlib. Xidmətin qlobal miqyasda istifadəyə verilməsi sonrakı mərhələdə nəzərdə tutulur.",
   "impact": "Kiçik sahibkarlar və fərdi şəxslər üçün telefonu ödəniş qəbul edən vasitəyə çevirmək Birbank üçün birbaşa imkandır.",
   "level": "Yüksək",
   "source": {
    "name": "Mastercard-ın xəbər relizi",
    "type": "Şirkət açıqlaması",
    "url": "https://s25.q4cdn.com/479285134/files/doc_news/Mastercard-Enables-Debit-Cardholders-to-Get-Paid-as-Easily-as-They-Pay-2026.pdf"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "thunes-bhutan",
   "date": "2026-11-16",
   "co": "Thunes",
   "type": "other",
   "region": "apac",
   "cat": "Pul köçürmələri",
   "short": "Thunes Butana ani pul köçürmələrini işə salıb",
   "title": "Thunes Butana real vaxt rejimində pul köçürmələrini işə salıb",
   "what": "Xaricdə yaşayanlar Butandakı bütün lisenziyalı banklara ani köçürmə edə bilirlər.",
   "summary": "Xaricdə 70 mindən çox Butan vətəndaşı yaşayır (əhalinin təxminən 10%-i). Pul köçürmələri 2024–2025-ci illərdə 69% artıb.",
   "impact": "Yeni miqrasiya marşrutlarında ani köçürmə tərəfdaşlıqları M10 üçün nümunədir.",
   "level": "İzləmə",
   "source": {
    "name": "Thunes-in xəbər səhifəsi",
    "type": "Şirkət açıqlaması",
    "url": "https://www.thunes.com/news/thunes-expands-real-time-payouts-to-bhutan-unlocking-the-nations-remittance-market/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "square-agents",
   "date": "2026-11-12",
   "co": "Square",
   "type": "other",
   "region": "na",
   "cat": "Satıcılar üçün xidmətlər",
   "ai": true,
   "short": "Square satıcılar üçün süni intellekt köməkçiləri təqdim edib",
   "title": "Square satıcıların işini asanlaşdıran “Squaremates” süni intellekt agentlərini istifadəyə verib",
   "what": "ABŞ-da satıcılar süni intellekt köməkçilərindən əlavə haqq ödəmədən istifadə edə bilirlər.",
   "summary": "Squaremates ABŞ-da satıcılar üçün ümumi istifadəyə verilib. Mal ehtiyatlarının yenilənməsi funksiyası hələ sınaq mərhələsindədir.",
   "impact": "Sahibkar müştərilər üçün süni intellekt köməkçisi Birbank biznes xidmətlərində ideya ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Square-in press-relizi",
    "type": "Şirkət açıqlaması",
    "url": "https://squareup.com/us/en/press/introducing-squaremates"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "airwallex-sentinel",
   "date": "2026-11-12",
   "co": "Airwallex",
   "type": "other",
   "region": "global",
   "cat": "Təhlükəsizlik xidmətləri",
   "ai": true,
   "short": "Airwallex fırıldaqçılığa qarşı süni intellektli qoruma əlavə edib",
   "title": "Airwallex fırıldaqçılığa qarşı süni intellektli “Sentinel” sistemini istifadəyə verib",
   "what": "Ödəniş müştəriləri üçün süni intellekt əsaslı yeni fırıldaqçılıq yoxlaması təqdim olunub.",
   "summary": "Şirkətin açıqlamasına görə, sistem fırıldaqçılıq səviyyəsini 5 dəfəyədək azalda bilər. ABŞ-da qeydiyyatlı bizneslər Amex ödənişləri üzrə 14 valyutada hesablaşma apara bilirlər (erkən giriş).",
   "impact": "Fırıldaqçılığa qarşı süni intellektli sistemlər Birbank-ın təhlükəsizlik yanaşması ilə müqayisə edilə bilər.",
   "level": "Orta",
   "source": {
    "name": "Airwallex bloqu",
    "type": "Şirkət açıqlaması",
    "url": "https://www.airwallex.com/en-us/blog/new-at-airwallex-november-edition-2026"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "unionpay-tenpay",
   "date": "2026-11-06",
   "co": "UnionPay International",
   "type": "other",
   "region": "apac",
   "cat": "Pul köçürmələri",
   "short": "UnionPay və TenPay pul köçürmələri üzrə əməkdaşlığa başlayıb",
   "title": "UnionPay International və TenPay Global ölkələrarası köçürmələr üzrə memorandum imzalayıb",
   "what": "İki böyük Çin şirkəti sərhədlərarası pul köçürmələri üzrə birgə işləməyə razılaşıb.",
   "summary": "UnionPay MoneyExpress 14 APEC iqtisadiyyatında mövcuddur. İstifadə ssenarilərinə fərdi köçürmələr, əmək haqqı və sığorta ödənişləri daxildir.",
   "impact": "Böyük pul köçürmə şəbəkələri arasında əməkdaşlıq beynəlxalq köçürmə tərəfdaşları seçərkən nəzərə alınmalıdır.",
   "level": "İzləmə",
   "source": {
    "name": "Vietnam Investment Review",
    "type": "Xəbər nəşri",
    "url": "https://vir.com.vn/unionpay-international-partners-with-tenpay-global-on-cross-border-remittances-164633.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "ebanx-opay",
   "date": "2026-10-22",
   "co": "EBANX",
   "type": "other",
   "region": "af",
   "cat": "Onlayn ödəniş",
   "short": "Nigeriyada pul kisəsi ilə abunə ödənişləri başlayıb",
   "title": "EBANX Nigeriyada OPay pul kisəsi ilə təkrarlanan abunə ödənişlərini əlavə edib",
   "what": "Nigeriyada istifadəçilər abunə xidmətlərini bank kartı olmadan OPay pul kisəsindən ödəyə bilirlər.",
   "summary": "OPay-in 40 milyon aylıq aktiv istifadəçisi var. Nigeriyada yetkin əhalinin cəmi 5%-inin kredit kartı var. EBANX 13 inkişaf etməkdə olan bazarda təkrarlanan alternativ ödənişlər təklif edir.",
   "impact": "Kartsız istifadəçilər üçün pul kisəsindən abunə ödənişi M10 üçün tərəfdaşlıq imkanıdır.",
   "level": "İzləmə",
   "source": {
    "name": "PYMNTS",
    "type": "Xəbər nəşri",
    "url": "https://www.pymnts.com/subscriptions/2026/ebanx-adds-recurring-wallet-payments-nigeria-through-opay/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "fiserv-coin",
   "date": "2026-10-01",
   "co": "Fiserv",
   "type": "other",
   "region": "na",
   "cat": "Rəqəmsal valyutalar",
   "short": "Fiserv platformasında bank stablecoin-i işləməyə başlayıb",
   "title": "Fiserv-in rəqəmsal aktiv platforması Şimali Dakota Bankının stablecoin-i ilə işə düşüb",
   "what": "Banklar üçün stablecoin infrastrukturu ilk dəfə real istifadəyə keçib.",
   "summary": "Platformada ilk istifadə olunan stablecoin dollar əsaslı Roughrider Coin-dir. Platforma Şimali Dakotada 90-dan çox bank və kredit ittifaqına xidmət edir.",
   "impact": "Stablecoin infrastrukturunu xidmət kimi təklif edən provayderlər uzunmüddətli perspektivdə izlənməlidir.",
   "level": "İzləmə",
   "source": {
    "name": "PYMNTS",
    "type": "Xəbər nəşri",
    "url": "https://www.pymnts.com/blockchain/2026/fiserv-digital-asset-platform-goes-live-with-bank-of-north-dakota-stablecoin/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "nexi-refibuy",
   "date": "2026-09-17",
   "co": "Nexi",
   "type": "other",
   "region": "eu",
   "cat": "Satıcılar üçün xidmətlər",
   "ai": true,
   "short": "Nexi satıcıların süni intellekt alış köməkçilərində görünməsinə kömək edir",
   "title": "Nexi və ReFiBuy satıcıların məhsullarını süni intellekt alış agentlərində görünməsini təmin etmək üçün əməkdaşlığa başlayıb",
   "what": "Satıcıların məhsulları süni intellekt köməkçilərinin tövsiyələrində görünəcək şəkildə hazırlanır.",
   "summary": "Nexi-nin 11 ölkədə təxminən 28 min istehlakçı arasında apardığı sorğuya görə, yarıdan çoxu son bir ayda alış axtarışında süni intellektdən istifadə edib. Nexi 25-dən çox ölkədə milyonlarla satıcıya xidmət göstərir.",
   "impact": "Satıcı tərəfdaşların süni intellekt axtarışına hazırlığı ticarət xidmətlərində yeni dəyər ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Nexi Group-un press-relizi",
    "type": "Şirkət açıqlaması",
    "url": "https://www.nexigroup.com/content/dam/corp/downloads/media/press-release/2026/2026-09-17-pr-Nexi_ReFiBuy-ENG.pdf"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "paynet-duitnow",
   "date": "2026-10-30",
   "co": "PayNet",
   "type": "other",
   "region": "apac",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Malayziyanın milli QR-ı xaricdə işləməyə başlayıb",
   "title": "Malayziyanın PayNet şəbəkəsi DuitNow QR ilə xaricdə ödənişi Alipay+ vasitəsilə işə salıb",
   "what": "Malayziya bank müştəriləri öz bank tətbiqləri ilə xaricdə QR ödənişi edə bilirlər.",
   "summary": "Maybank, CIMB və Hong Leong Bank ilk qoşulan banklardır. Xidmət Çin, Honq Konq, Cənubi Koreya, Filippin və Laosda işləyir. PayNet 2025-ci ildə təxminən 30 milyon sərhədlərarası əməliyyat qeydə alıb (2024-cü illə müqayisədə təxminən 150% çox).",
   "impact": "Milli QR-ın xaricə çıxarılması AÖS və bank tətbiqləri üçün maraqlı yol xəritəsidir.",
   "level": "Orta",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/paynet-launches-outbound-duitnow-qr-payments-through-alipay"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "humo-stablecoin",
   "date": "2026-09-07",
   "co": "Humo",
   "type": "other",
   "region": "cis",
   "cat": "Rəqəmsal valyutalar",
   "short": "Özbəkistanda milli valyuta stablecoin-i sınaqdan keçirilir",
   "title": "Özbəkistanda soma bağlı Humo stablecoin-inin sınağı tənzimləyicinin nəzarəti altında başlayıb",
   "what": "Dəyəri soma bağlı rəqəmsal pulla mal və xidmət ödənişləri sınaqdan keçirilir.",
   "summary": "1 Humo 1 soma bərabərdir və dövlət qiymətli kağızları ilə təmin olunur. 20-dən çox sahibkar iştirak etməyə hazırdır. Sınaq 12 ay üçün nəzərdə tutulub və ən çoxu 3 ilədək uzadıla bilər.",
   "impact": "Regionda milli valyuta stablecoin-i təcrübəsi diqqətlə izlənməlidir.",
   "level": "Orta",
   "source": {
    "name": "Spot.uz",
    "type": "Xəbər nəşri",
    "url": "https://www.spot.uz/ru/2026/09/07/stablecoin-humo/"
   },
   "status": "Təsdiqlənib"
  }
 ],
 "future": [
  {
   "when": "Yaxın həftələrdə",
   "co": "PayPal",
   "title": "Venmo-da çek üzrə hesab bölgüsü hamıya açılacaq",
   "what": "Çeki skan edərək ortaq hesabı bölmək funksiyası bütün istifadəçilərə təqdim ediləcək (9 noyabr tarixli açıqlama).",
   "url": "https://newsroom.paypal-corp.com/news"
  },
  {
   "when": "Növbəti rüblərdə",
   "co": "Samsung Wallet",
   "title": "Samsung Wallet-də QR ödənişi yeni ölkələrə yayılacaq",
   "what": "Visa və Samsung əlavə bazarlarda istifadəyə verməyi planlaşdırır.",
   "url": "https://www.manilatimes.net/2026/11/16/tmt-newswire/pr-newswire/visa-and-samsung-bring-scan-to-pay-to-mobile-devices-across-asia-pacific-with-samsung-wallet/2470457"
  },
  {
   "when": "2026-cı ilin sonu",
   "d": "2026-12-31",
   "co": "Google",
   "title": "Google Pay Walmart-ın ABŞ-dakı bütün mağazalarında işləyəcək",
   "what": "Telefonla ödəniş Walmart-ın ABŞ-dakı bütün mağaza və klublarında mümkün olacaq.",
   "url": "https://blog.google/products-and-platforms/platforms/google-pay/tap-to-pay-google-pay-walmart/"
  },
  {
   "when": "2026-cı ilin sonu",
   "d": "2026-12-31",
   "co": "Stripe",
   "title": "Stripe stablecoin kartlarının əhatəsini 100 ölkəyə çatdıracaq",
   "what": "Şirkət stablecoin əsaslı kart buraxılışının 100 ölkəni əhatə etməsini hədəfləyir.",
   "url": "https://stripe.com/blog/new-ways-for-fintechs-to-move-money-and-expand-globally"
  },
  {
   "when": "2026-cı ilin sonu",
   "d": "2026-12-31",
   "co": "HSBC",
   "title": "HSBC stablecoin pul kisəsini mobil banka əlavə edəcək",
   "what": "Stablecoin pul kisəsi HSBC-nin Honq Konq mobil bankçılıq tətbiqinə əlavə olunacaq.",
   "url": "https://www.pymnts.com/blockchain/2026/hsbc-launches-hong-kong-dollar-stablecoin-for-everyday-payments/"
  },
  {
   "when": "2026-cı ilin sonu",
   "d": "2026-12-31",
   "co": "Cash App",
   "title": "Cash App ispan dilini daha geniş istifadəyə verəcək",
   "what": "İspan dilində versiyanın ilin sonunadək daha geniş əlçatan olacağı gözlənilir.",
   "url": "https://cash.app/press/cash-app-spanish-rolling-out-customers"
  },
  {
   "when": "2027-ci ilin birinci yarısı",
   "co": "JPMorgan",
   "title": "JPMorgan bir neçə süni intellekt agenti ilə yeni sınaq planlaşdırır",
   "what": "Daha mürəkkəb mərhələnin 2027-ci ilin birinci yarısında başlaması hədəflənir.",
   "url": "https://www.cnbc.com/2026/11/18/jpmorgan-hyundai-card-ai-agents-payments.html"
  },
  {
   "when": "2027-ci ilin birinci yarısı",
   "co": "21 maliyyə qurumu",
   "title": "Bankların ortaq dollar stablecoin-i buraxılacaq",
   "what": "Tənzimlənən ABŞ dolları stablecoin-inin buraxılışı hədəflənir.",
   "url": "https://thepaypers.com/crypto-web3-and-cbdc/news/21-financial-firms-plan-regulated-usd-stablecoin-for-2027"
  },
  {
   "when": "2027-ci ilin ikinci rübü",
   "co": "Wero",
   "title": "Wero abunə və çatdırılma zamanı ödənişi əlavə edəcək",
   "what": "Niderlandda abunə ödənişləri və çatdırılma zamanı ödəniş funksiyaları təqdim ediləcək.",
   "url": "https://wero-wallet.eu/nl-en/news/wero-ecommerce-netherlands"
  },
  {
   "when": "2027-ci ilin ortası",
   "co": "Google",
   "title": "Google Pay Walmart-ın yanacaqdoldurma məntəqələrində də istifadəyə veriləcək",
   "what": "Telefonla ödəniş yanacaqdoldurma məntəqələrinə də gətiriləcək.",
   "url": "https://blog.google/products-and-platforms/platforms/google-pay/tap-to-pay-google-pay-walmart/"
  },
  {
   "when": "2027-ci il",
   "co": "Visa",
   "title": "Visa iki yeni təhlükəsizlik alətini hamıya təqdim edəcək",
   "what": "Təchizatçı yoxlaması və virtual kartla ödənişdə əlavə təsdiq alətlərinin hamı üçün əlçatan olacağı gözlənilir.",
   "url": "https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22866.html"
  },
  {
   "when": "2027-ci il",
   "co": "Mastercard",
   "title": "Mastercard yerli ödənişləri 200-dən çox ölkəyə genişləndirəcək",
   "what": "Yerli valyutada ödənişlərin 200-dən çox ölkə və ərazidə 40-dan artıq valyutanı əhatə edəcəyi gözlənilir.",
   "url": "https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-and-BVNK-Launch-Global-Money-Platform-to-Power-a-Multi-Money-World/default.aspx"
  },
  {
   "when": "2027-ci il",
   "co": "Visa",
   "title": "Visa-nın süni intellekt proqramına yeni iştirakçılar qoşulacaq",
   "what": "2027-ci il ərzində Avropada daha çox qurum və satıcının proqrama qoşulacağı gözlənilir.",
   "url": "https://www.mynewsdesk.com/uk/visa/pressreleases/visa-expands-agentic-ready-to-help-scale-trusted-ai-commerce-across-europe-3478924"
  },
  {
   "when": "2027-ci ilin sonu",
   "co": "Wero",
   "title": "Niderlandda iDEAL-dan Wero-ya keçid tamamlanacaq",
   "what": "Təxminən 15 milyon istehlakçını əhatə edən keçidin 2027-ci ilin sonunadək başa çatacağı gözlənilir.",
   "url": "https://wero-wallet.eu/nl-en/news/wero-ecommerce-netherlands"
  }
 ],
 "outside": [
  {
   "date": "2026-04-29",
   "co": "Stripe",
   "title": "Stripe Sessions tədbirində 288 yeni məhsul və funksiya açıqlanıb",
   "url": "https://stripe.com/newsroom/news/sessions-2026",
   "note": "Onların arasında süni intellekt köməkçiləri üçün “Link” pul kisəsi də var."
  }
 ],
 "story": {
  "updated": "2026-11-27",
  "trends": [
   {
    "tag": "Süni intellektlə ödənişlər",
    "color": "#6D5BD0",
    "title": "Süni intellekt ödəniş etməyə başlayır",
    "companies": "Visa, Mastercard",
    "text": "20 oktyabr 2026 tarixində Visa, BILL və Billtrust süni intellekt köməkçisinin fakturanı müstəqil ödədiyi real sınağa başlayıb. 30 sentyabr 2026 tarixində isə Mastercard ödənişin proqram tərəfindən başladılması ehtimalını göstərən bal təqdim edib (hələlik ABŞ-da sınaq mərhələsindədir).",
    "url": "https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22866.html",
    "cards": [
     {
      "label": "Visa · 20 oktyabr 2026",
      "title": "Real sınaq: BILL və Billtrust",
      "caption": "Köməkçi fakturanı təchizatçının portalında müstəqil ödəyir"
     },
     {
      "label": "Mastercard · 30 sentyabr 2026",
      "title": "Süni intellekt balı",
      "caption": "Ödənişin proqram tərəfindən başladılması ehtimalı (ABŞ-da sınaq)"
     }
    ],
    "stats": [
     {
      "value": 14.6,
      "prefix": "$",
      "suffix": " trln",
      "decimals": 1,
      "caption": "2029-cu ildə korporativ virtual kart ödənişlərinin proqnozlaşdırılan həcmi (Juniper Research, Visa-nın istinadı ilə)"
     },
     {
      "value": 10,
      "prefix": "1/",
      "suffix": "",
      "decimals": 0,
      "caption": "2030-cu ilədək hər 10 istehlakçıdan birinin alış-verişdə süni intellekt köməkçisindən istifadə edəcəyi proqnozlaşdırılır (Mastercard-ın istinad etdiyi proqnoz)"
     }
    ],
    "chips": [
     "Visa-nın süni intellekt ödəniş platforması",
     "Etibarlı köməkçi qaydaları",
     "Köməkçinin kimliyinin yoxlanılması",
     "Təhlükəsiz mühit (Cloudflare)"
    ]
   },
   {
    "tag": "Stablecoin",
    "color": "#1E6FE8",
    "title": "Stablecoin gündəlik ödənişlərə daxil olur",
    "companies": "Stripe, Visa, Mastercard",
    "text": "Stablecoin dəyəri dollar kimi müəyyən bir valyutaya bağlanan rəqəmsal puldur. Stripe 160 bazarda onun vasitəsilə dərhal pul göndərməyi təklif edir və stablecoin əsaslı kartları Avropa İttifaqının 27 ölkəsində istifadəyə verir. Visa və Mastercard da bu istiqamətdə yeni həllər açıqlayıb.",
    "url": "https://stripe.com/blog/new-ways-for-fintechs-to-move-money-and-expand-globally",
    "stats": [
     {
      "value": 160,
      "prefix": "",
      "suffix": "",
      "decimals": 0,
      "caption": "bazarda stablecoin ilə dərhal pul göndərmə (Stripe)"
     },
     {
      "value": 65,
      "prefix": "",
      "suffix": "+",
      "decimals": 0,
      "caption": "ölkədə stablecoin əsaslı kart buraxılışı (o cümlədən 27 Aİ ölkəsi)"
     },
     {
      "value": 100,
      "prefix": "",
      "suffix": "",
      "decimals": 0,
      "caption": "ölkə: 2026-cı ilin sonu üçün hədəf (Stripe)"
     },
     {
      "value": 800,
      "prefix": "$",
      "suffix": "+ mln",
      "decimals": 0,
      "caption": "OUSD stablecoin-inin dövriyyəsi (Stripe-ın açıqlaması)"
     }
    ],
    "chips": [
     "Visa Direct: stablecoin ilə köçürmə (15 oktyabr 2026)",
     "Mastercard və BVNK platforması (15 oktyabr 2026)"
    ]
   },
   {
    "tag": "Rəqəmsal pul kisələri",
    "color": "#0E9F8E",
    "title": "Pul kisələri bir-birinə qoşulur",
    "companies": "Mastercard, Tencent, Google",
    "text": "Mastercard-ın “Wallet Pay” xidməti (9 sentyabr 2026) müxtəlif pul kisələrinin təmassız ödənişdə, QR kodla və internetdə eyni qaydada işləməsinə imkan yaradır. Tencent isə 16 ölkə və regiondan 60-dan çox xarici pul kisəsini öz sisteminə qoşub.",
    "url": "https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-Launches-Wallet-Pay-to-Scale-Digital-Wallets-Worldwide/default.aspx",
    "stats": [
     {
      "value": 4.3,
      "prefix": "",
      "suffix": " mlrd",
      "decimals": 1,
      "caption": "dünyada rəqəmsal pul kisəsi istifadəçisi (Mastercard-ın açıqlaması)"
     },
     {
      "value": 3.7,
      "prefix": "",
      "suffix": "+ mlrd",
      "decimals": 1,
      "caption": "Mastercard kartı rəqəmsal pul kisələrinə əlavə edilə bilər"
     },
     {
      "value": 60,
      "prefix": "",
      "suffix": "+",
      "decimals": 0,
      "caption": "xarici pul kisəsi, 16 ölkə və region (Tencent)"
     },
     {
      "value": 290,
      "prefix": "+",
      "suffix": "%",
      "decimals": 0,
      "caption": "Çinə səfər edən MoMo istifadəçilərinin gündəlik əməliyyat artımı (Tencent-in açıqlaması)"
     }
    ],
    "chips": [
     "Google Pay Walmart-da (21 avqust 2026)",
     "Hindistanda UPI ilə təmassız ödəniş (14 sentyabr 2026)"
    ]
   }
  ],
  "ideas": [
   {
    "label": "Birbank · fırıldaqçılıqla mübarizə",
    "text": "Fırıldaqçılıqla mübarizə komandası üçün ödənişi insanın, yoxsa proqramın başlatdığını bilmək yeni və faydalı məlumat ola bilər."
   },
   {
    "label": "M10 · pul kisəsi və dostlar arasında ödəniş",
    "text": "M10 kimi pul kisəsi tətbiqləri üçün başqa ölkələrin pul kisələri ilə qarşılıqlı işləmək gələcək inkişaf istiqaməti ola bilər. Dostlar arasında hesabın bölüşdürülməsi gündəlik ehtiyacdır. Bu, M10 üçün sadə və faydalı funksiya ideyasıdır."
   },
   {
    "label": "Ekosistem · ani ödənişlər",
    "text": "Bu addım Azərbaycanın Ani Ödənişlər Sistemi (AÖS) üçün oxşar köməkçi və təhlükəsizlik alətlərinə nümunə ola bilər. Bu, Birbank və M10 üçün də birbaşa müqayisə imkanı yaradır."
   }
  ]
 }
};

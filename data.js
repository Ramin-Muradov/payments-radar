/* Payments Radar: xəbərlər, planlar və əsas istiqamətlər.
   Bu faylda yalnız məlumat (JSON) ola bilər. Qaydalar: DAILY.md. Yoxlama: node check-data.js */
const DATA=
{
 "asOf": "2026-12-03",
 "window": {
  "from": "2026-11-03",
  "to": "2026-12-03"
 },
 "items": [
  {
   "id": "adyen-visa-passkey",
   "date": "2026-10-29",
   "co": "Adyen",
   "type": "other",
   "region": "eu",
   "cat": "Təhlükəsizlik xidmətləri",
   "short": "Adyen: Visa Payment Passkey",
   "title": "Adyen Visa Payment Passkey xidmətini Böyük Britaniyada onlayn ödənişlərin təsdiqi üçün təqdim edib",
   "what": "Adyen Authenticate modulu vasitəsilə alıcılar onlayn ödənişi telefonun barmaq izi və ya üz tanıma kimi kilid açma üsulu ilə təsdiqləyə biləcək.",
   "summary": "Adyen Visa Payment Passkey xidmətini Adyen Uplift paketinin Authenticate modulu üzərindən təqdim edib. Kartı verən bank şəxsiyyəti təsdiqlədikdən və alıcı parol açarı yaratdıqdan sonra növbəti uyğun ödənişlər cihazın kilid açma üsulu ilə təsdiqlənir. Xidmət əvvəlcə Böyük Britaniyada işə düşür, əlavə təkmilləşdirmələr və qlobal yayım 2027-ci il üçün planlaşdırılır.",
   "impact": "Birbank və m10 üçün onlayn ödənişlərdə birdəfəlik kod əvəzinə cihazın kilid açma üsulundan istifadənin nəzərdən keçirilməsi faydalı ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Adyen",
    "type": "Şirkət açıqlaması",
    "url": "https://www.adyen.com/de_DE/presse-und-medien/adyen-visa-payment-passkey"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "checkout-visa-passkey",
   "date": "2026-10-29",
   "co": "Checkout.com",
   "type": "other",
   "region": "eu",
   "cat": "Təhlükəsizlik xidmətləri",
   "short": "Checkout.com: Visa Payment Passkey",
   "title": "Checkout.com Visa Payment Passkey xidmətini Böyük Britaniya və Avropadakı seçilmiş satıcılar üçün işə salıb",
   "what": "Alıcılar onlayn ödənişi birdəfəlik kod əvəzinə telefonun barmaq izi və ya üz tanıma kimi kilid açma üsulu ilə təsdiqləyə bilirlər.",
   "summary": "Checkout.com Visa Payment Passkey xidmətinin işə düşdüyünü açıqlayıb. Yayım mərhələlərlə aparılır və ilk olaraq Böyük Britaniya və Avropada seçilmiş satıcılarla başlayır. Satıcılar xidmətdən Checkout.com-un mövcud autentifikasiya infrastrukturu vasitəsilə yeni ödəniş səhifəsi qurmadan istifadə edə bilir, parol açarı mümkün olmadıqda isə mövcud təsdiq üsulları işlədilir.",
   "impact": "Onlayn ödənişlərdə təsdiq mərhələsinin sadələşdirilməsi Birbank və m10 üçün istifadəçi rahatlığı baxımından izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Checkout.com",
    "type": "Şirkət açıqlaması",
    "url": "https://www.checkout.com/newsroom/checkout-com-brings-visa-payment-passkey-to-merchants-globally"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "thunes-unionpay-china",
   "date": "2026-11-02",
   "co": "Thunes",
   "type": "other",
   "region": "apac",
   "cat": "Pul köçürmələri",
   "short": "Thunes və UnionPay: Çinə köçürmələr",
   "title": "Thunes və UnionPay International Çinin materik hissəsindəki UnionPay kartlarına ani və yüksək limitli köçürmələri işə salıb",
   "what": "Thunes şəbəkəsinin üzvləri tək proqram interfeysi vasitəsilə Çindəki UnionPay kartlarına ani köçürmə göndərə bilirlər.",
   "summary": "Thunes və UnionPay International ittifaqı genişləndirərək Çinin materik hissəsindəki UnionPay kartlarına ani ölkələrarası köçürmələri təqdim edib. Hər alıcı kart sahibinə gündə 10 000 ABŞ dollarına qədər köçürmək mümkündür, xidmət 79 Çin bankının kart sahiblərini əhatə edir. Genişlənmə üçün hədəf istiqamətlər sırasında Afrika, Avstraliya, İndoneziya, Yeni Zelandiya, Tailand və ABŞ göstərilib.",
   "impact": "Kart nömrəsinə ani ölkələrarası köçürmə modeli Birbank və m10 üçün pul köçürmələri xidmətlərinin inkişafında nümunə ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/thunes-and-unionpay-international-launch-instant-payouts-to-china"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "stripe-samsung-stablecoin",
   "date": "2026-11-05",
   "co": "Stripe",
   "type": "other",
   "region": "na",
   "cat": "Rəqəmsal valyutalar",
   "short": "Stripe: Samsung Wallet-də stablecoin alışı",
   "title": "Stripe Samsung Wallet-in yeni stablecoin hesabında USDC alışını təmin edib",
   "what": "Samsung Wallet istifadəçiləri Stripe Crypto Onramp vasitəsilə Samsung Pay, kart və ya ACH ilə USDC ala bilirlər.",
   "summary": "Stripe-ın Crypto Onramp xidməti Samsung Wallet-in yeni Stablecoin Account bölməsində stablecoin alışını təmin edib. Alıcılar USDC-ni Samsung Pay, kredit və debet kartları və ya ACH ilə ala bilir, şəxsiyyətin təsdiqi, qaydalara uyğunluq və fırıldaqçılığın qarşısının alınması Stripe tərəfindən həyata keçirilir. Xidmət ABŞ-da uyğun istifadəçilər üçün nəzərdə tutulub və Samsung Pay Crypto Onramp işlədən şirkətlər üçün də əlçatan olub.",
   "impact": "Mobil cüzdanda stablecoin alışı imkanı Birbank və m10 üçün rəqəmsal aktivlərə yanaşmanın izlənməsi baxımından maraqlı ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Stripe",
    "type": "Şirkət açıqlaması",
    "url": "https://stripe.com/newsroom/news/stripe-powers-stablecoin-purchases-in-samsung-wallet"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "stripe-hsbc-tap",
   "date": "2026-11-10",
   "co": "HSBC",
   "type": "other",
   "region": "eu",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Stripe və HSBC UK: Tap to Pay",
   "title": "Stripe və HSBC UK Böyük Britaniyada kiçik bizneslər üçün telefonla təmassız ödəniş qəbulunu təqdim edib",
   "what": "HSBC UK-un uyğun kiçik biznes müştəriləri ayrıca kart terminalı olmadan telefonla təmassız ödəniş qəbul edə bilirlər.",
   "summary": "HSBC UK Stripe-ın ödəniş infrastrukturu ilə Tap to Pay xidmətini təqdim edib. Uyğun biznes müştərilər xidməti HSBC Business Banking tətbiqində qura bilir və uyğun smartfonla dəstəklənən təmassız ödənişləri qəbul edir. Xidmət Böyük Britaniyada uyğun kiçik biznes müştərilər üçün nəzərdə tutulub.",
   "impact": "Bank tətbiqi içində telefonla ödəniş qəbulu Birbank və m10 üçün sahibkarlara yönəlmiş xidmətlər baxımından nümunə ola bilər.",
   "level": "Orta",
   "source": {
    "name": "Stripe",
    "type": "Şirkət açıqlaması",
    "url": "https://stripe.com/newsroom/news/stripehsbc-power-tap-to-pay-for-uk-small-businesses"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "wise-us-interest-stocks",
   "date": "2026-11-10",
   "co": "Wise",
   "type": "other",
   "region": "na",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "Wise: ABŞ-da faiz və səhmlər",
   "title": "Wise ABŞ müştərilərinə dollar balansı üzərində gəlir əldə etmək üçün Wise Interest və Stocks məhsullarını təqdim edib",
   "what": "ABŞ müştəriləri mövcud dollar balansından başlayaraq pul bazarı fonduna və S&P 500 indeks fonduna sərmayə qoya bilirlər.",
   "summary": "Wise ilk dəfə ABŞ broker-diler lisenziyasından istifadə edərək Wise Interest və Stocks məhsullarını təqdim edib. Wise Interest balansı dövlət təminatlı aktivlərə yatıran pul bazarı fonduna yönəldir, Stocks isə S&P 500 indeks fonduna sərmayə imkanı verir. Müştərilər məhsulları öz seçimi ilə aktivləşdirir və eyni balansdan pul göndərmək və xərcləmək imkanını saxlayır, gəlir isə zəmanətli deyil.",
   "impact": "Balans üzərində gəlir imkanı Birbank və m10 üçün e-cüzdan xidmətlərinin zənginləşdirilməsi baxımından izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Wise",
    "type": "Şirkət açıqlaması",
    "url": "https://newsroom.wise.com/en-NAM/274326-wise-expands-us-product-suite-giving-customers-new-ways-to-earn-returns/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "amex-marriott-bright-ca",
   "date": "2026-11-10",
   "co": "American Express",
   "type": "other",
   "region": "na",
   "cat": "Kartlar",
   "short": "Amex Kanada: yeni Marriott Bonvoy kartı",
   "title": "American Express Kanadada illik haqqı olmayan Marriott Bonvoy Bright kartını elan edib",
   "what": "Yeni kart 2027-ci il fevralın 9-dan istifadəyə veriləcək, mövcud Marriott Bonvoy kartlarının imkanları isə yenilənəcək.",
   "summary": "American Express Kanada üçün illik haqqı olmayan Marriott Bonvoy Bright kartını elan edib, kart hələ istifadəyə verilməyib və 2027-ci il fevralın 9-da təqdim olunacaq. Yeni kart iştirakçı otellərdə 3 qat, uyğun restoran xərclərində 2 qat bonus xal qazandırır və Silver Elite statusunu pulsuz verir. Mövcud Marriott Bonvoy kartlarında da imkanlar genişlənir, fərdi kartın illik haqqı 120 dollardan 150 dollara qalxacaq.",
   "impact": "Tərəfdaş brendlə birgə kart və bonus proqramı modeli Birbank və m10 üçün kart təkliflərinin hazırlanmasında nümunə ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Cantech Letter (Amex Canada press-relizi)",
    "type": "Press-reliz",
    "url": "https://www.cantechletter.com/newswires/american-express-and-marriott-bonvoy-expand-canadian-card-portfolio-with-new-no-annual-fee-card-and-enhanced-benefits/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "amex-resy-rewards",
   "date": "2026-11-17",
   "co": "American Express",
   "type": "other",
   "region": "na",
   "cat": "Kartlar",
   "short": "Amex: Resy Rewards proqramı",
   "title": "American Express və Resy restoranda ödəniş edən kart sahiblərinə əlavə Membership Rewards xalları verən Resy Rewards proqramını təqdim edib",
   "what": "ABŞ-da uyğun Amex kartı sahibləri iOS üçün Resy tətbiqində Resy Rewards vasitəsilə rezervasiya edib iştirakçı restoranda ödəniş etdikdə hər dollara 4 əlavə xal qazanırlar; proqram əvvəlcə Nyu-Yorkda başlayır.",
   "summary": "Resy Rewards proqramı ilə uyğun Amex kartı sahibləri Resy iOS tətbiqində Rewards bölməsi vasitəsilə rezervasiya edib hesabı qeydiyyatdan keçmiş kartla ödədikdə hər uyğun dollara 4 əlavə xal qazanır. Proqram əvvəlcə Nyu-Yorkda başlayıb, 2027-ci ildə ABŞ-ın digər şəhərlərinə yayılacaq. Xal limiti və şərtlər tətbiq olunur.",
   "impact": "Kart və restoran tətbiqi arasında bonus əlaqəsi Birbank və m10 üçün tərəfdaş bonus proqramlarının hazırlanmasına nümunə ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Resy və American Express-in press-relizi (Business Wire, Finviz)",
    "type": "Press-reliz",
    "url": "https://finviz.com/news/424085/introducing-resy-rewards-a-new-way-for-american-express-card-members-to-earn-membership-rewards-points-when-dining-out"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "stripe-deel-card",
   "date": "2026-11-24",
   "co": "Stripe",
   "type": "other",
   "region": "global",
   "cat": "Kartlar",
   "short": "Stripe və Deel: stablecoin kartı",
   "title": "Stripe Deel platformasının podratçılara stablecoin balansını xərcləməyə imkan verən kartını təmin edib",
   "what": "Deel podratçıları öz gəlirlərini stablecoin balansında saxlayıb Visa ödəniş kartı ilə dünyanın hər yerində xərcləyə bilirlər.",
   "summary": "Stripe Issuing kart funksiyasını, Bridge isə Deel-in yaratdığı DLUSD stablecoin-ini təmin edir, pul kisəsini Privy idarə edir. Kart Latın Amerikası, Karib hövzəsi və Afrikada 26 bazarda əlçatandır və 1,5 faizə qədər keşbek verir. Kart Lead Bank tərəfindən buraxılan ön ödənişli Visa debet kartıdır, Deel isə bank deyil, maliyyə texnologiyası platformasıdır.",
   "impact": "Stablecoin balansını kartla xərcləmək modeli Birbank və m10 üçün rəqəmsal valyuta ilə gündəlik ödəniş imkanlarının izlənməsi baxımından maraqlı ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Stripe",
    "type": "Şirkət açıqlaması",
    "url": "https://stripe.com/newsroom/news/stripe-powers-new-deel-card-that-lets-contractors-spend-their-earnings-in-stablecoins-globally"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "google-wallet-ios-us",
   "date": "2026-11-17",
   "co": "Google",
   "type": "wallet",
   "region": "na",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "Google Wallet iPhone-da",
   "title": "Google Wallet ABŞ-da iPhone istifadəçiləri üçün istifadəyə verilib",
   "what": "Google Wallet tətbiqi ABŞ-da iOS cihazlarında App Store vasitəsilə əlçatan olub.",
   "summary": "Tətbiq Gmail və digər Google xidmətləri ilə sinxronlaşaraq bağlama izləmə, uçuş biletləri, konsert biletləri və qəbzləri bir yerdə toplayır. İstifadəçilər sədaqət və idman zalı kartlarını telefon kamerası ilə əlavə edə, ödəniş kartlarını idarə edə və Google üzərindən edilən alışların təsdiqini və çatdırılma məlumatını izləyə bilir. Mənbədə qeyd olunur ki, iOS-da təmassız ödəniş hələlik dəstəklənmir.",
   "impact": "Süni intellektin təklifi: cüzdan tətbiqlərinin biletləri, qəbzləri və kartları bir yerdə toplaması istifadəçi vərdişlərini dəyişə bilər. Bank tətbiqləri üçün bu istiqaməti izləmək faydalı ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Google blogu",
    "type": "Şirkətin bloqu",
    "url": "https://blog.google/products-and-platforms/platforms/google-pay/wallet-available-ios-united-states/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "alipayplus-pix-brazil",
   "date": "2026-11-19",
   "co": "Ant International (Alipay+)",
   "type": "wallet",
   "region": "global",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Alipay+ Pix ilə birləşib",
   "title": "Ant International-ın Alipay+ şlüzü Braziliyanın Pix ani ödəniş sistemi ilə birləşdirilib",
   "what": "Alipay+ ilə bağlı 50-dən çox xarici e-cüzdan və bank tətbiqinin istifadəçiləri Braziliyada Pix QR kodlarını oxudaraq ödəniş edə bilir.",
   "summary": "Ant International açıqlayıb ki, səyahətçilər mağaza, restoran və turizm məkanlarında Pix QR kodlarını yeni tətbiq yükləmədən, mövcud ödəniş tətbiqləri ilə oxuda bilir. Pix Alipay+ın Asiya, Yaxın Şərq və Latın Amerikasında əməkdaşlıq etdiyi 16 milli QR ödəniş sxemindən ən yenisidir. Açıqlamada ayrıca başlama tarixi göstərilməyib.",
   "impact": "Süni intellektin təklifi: milli ani ödəniş sxemlərinin xarici cüzdanlarla birləşməsi turistlərin yerli QR kodla ödənişini asanlaşdırır. Azərbaycanda QR ödənişlərinin xarici qonaqlar üçün açılması imkanı izlənə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Business Wire (Ant International)",
    "type": "Press-reliz",
    "url": "https://via.tt.se/pressmeddelande/4648422/ant-internationals-alipay-to-connect-over-50-global-e-wallets-with-pix-of-brazil?publisherId=259167"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "cashapp-nahmias-bandana",
   "date": "2026-11-09",
   "co": "Cash App",
   "type": "wallet",
   "region": "na",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Cash App bandana",
   "title": "Cash App modə brendi NAHMIAS ilə birlikdə toxunaraq ödəniş edilən bandana təqdim edib",
   "what": "Məhdud sayda buraxılan bandana Cash App Tag-ın yeni modeli kimi telefonsuz təmassız ödəniş üçün istifadə olunur.",
   "summary": "Bandana Cash App Tag-ın ilk dəfə tərəfdaşla hazırlanmış modelidir və üzərindəki toxunmuş nişan toxunma yerini göstərir. Sifarişlər 17 noyabrda Cash App tətbiqi vasitəsilə açılıb, qiyməti 85 dollardır və məhsul yalnız Cash App-da, ehtiyat bitənə qədər satılır.",
   "impact": "Süni intellektin təklifi: təmassız ödənişin geyim və aksesuar şəklində təqdim edilməsi brend və cüzdan əməkdaşlığının yeni formasıdır. Bu, ödəniş vasitələrinin gündəlik həyata inteqrasiyasına nümunə ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Cash App",
    "type": "Şirkət açıqlaması",
    "url": "https://cash.app/press/pay-by-bandana-with-nahmias-and-cash-app"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "jpm-receivables-matching",
   "date": "2026-11-02",
   "co": "JPMorgan",
   "type": "bank",
   "region": "na",
   "cat": "Şirkətlərin ödənişləri",
   "short": "Daxil olan ödənişlərin uyğunlaşdırılması",
   "title": "J.P. Morgan Payments daxil olan ödənişlərin uçotunu avtomatlaşdıran yeni məhsul təqdim edib",
   "what": "J.P. Morgan Payments daxil olan ödənişləri, göndərmə məlumatlarını və açıq debitor borclarını avtomatik uyğunlaşdıran Receivables Matching məhsulunu istifadəyə verib.",
   "summary": "Məhsul tənzimlənən uyğunlaşdırma qaydaları ilə daxil olan ödənişləri, ödəniş məlumatlarını və açıq borc məlumatlarını avtomatik tutuşdurur, istisna hallarını idarə edir və hesabat verir. O, Receivables Online xidmətlər toplusunun hissəsidir və J.P. Morgan Access vasitəsilə əlçatandır. Xidmət ABŞ və Kanadada təklif olunur.",
   "impact": "Gələn ödənişlərin hesablarla əl işi olmadan uyğunlaşdırılması şirkət müştəriləri üçün zamana qənaət edə bilər. Bu, biznes ödənişləri üzrə izləməyə dəyər bir nümunədir.",
   "level": "İzləmə",
   "source": {
    "name": "J.P. Morgan Payments",
    "type": "Şirkət açıqlaması",
    "url": "https://www.jpmorgan.com/payments/newsroom/receivables-matching-cash-application"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "jpm-strategic-payables",
   "date": "2026-11-10",
   "co": "JPMorgan",
   "type": "bank",
   "region": "na",
   "cat": "Şirkətlərin ödənişləri",
   "short": "Strategic Payables genişlənib",
   "title": "J.P. Morgan Payments təchizatçılara ödənişlər üçün Strategic Payables xidmətini virtual kart və çeklə genişləndirib",
   "what": "Strategic Payables xidməti əvvəlki ACH və Premium ACH seçimlərinə virtual kart və çek əlavə edib.",
   "summary": "Müştərilər təchizatçılara dörd üsulla ödənişi bir təcrübə və bir ödəniş faylı ilə, ERP sistemi vasitəsilə göndərə bilirlər. Xidmət Bottomline şirkətinin 635 mindən çox təchizatçını əhatə edən Paymode şəbəkəsindən istifadə edir və çoxsəviyyəli autentifikasiya tətbiq edir. Virtual kart və Premium ACH ilə ödənilən uyğun xərclər üzrə rebat qazanmaq mümkündür. Xidmət ABŞ müştəriləri üçündür.",
   "impact": "Bir faylla müxtəlif ödəniş üsullarının təklif olunması şirkət ödənişləri xidmətləri üçün nümunə ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "J.P. Morgan Payments",
    "type": "Şirkət açıqlaması",
    "url": "https://www.jpmorgan.com/payments/newsroom/strategic-payables-b2b-payments"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "jpm-unipaas-ireland",
   "date": "2026-10-29",
   "co": "Unipaas və JPMorgan",
   "type": "other",
   "region": "eu",
   "cat": "Satıcılar üçün xidmətlər",
   "short": "Unipaas İrlandiyada",
   "title": "Unipaas J.P. Morgan Payments dəstəyi ilə ödəniş xidmətlərini İrlandiyaya genişləndirib",
   "what": "Unipaas İrlandiyadakı bizneslərə və proqram platformalarına kart qəbulu və ödəniş xidmətləri təklif etməyə başlayıb.",
   "summary": "Unipaas proqram platformalarına öz adları ilə təqdim edə biləcəkləri ödəniş həllərini, əsasən onlayn ticarət üçün, təklif edir. J.P. Morgan satıcı hesablaşması, ödənişlərin emalı, hesablaşma və tənzimlənən ödəniş hesabı xidmətlərini təmin edir. Xidmət İrlandiyada işləyir, növbəti mərhələdə Avropa üzrə genişlənmə planlaşdırılır.",
   "impact": "Ödəniş xidmətlərinin proqram platformalarına daxil edilməsi satıcılar üçün xidmətlərdə izləməyə dəyər bir istiqamətdir.",
   "level": "İzləmə",
   "source": {
    "name": "J.P. Morgan Payments",
    "type": "Şirkət açıqlaması",
    "url": "https://www.jpmorgan.com/payments/newsroom/unipaas-payments-ireland-expansion"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "td-app-pull-funds",
   "date": "2026-10-29",
   "co": "TD Bank Group",
   "type": "bank",
   "region": "na",
   "cat": "Pul köçürmələri",
   "short": "Başqa bankdan vəsait çəkmək",
   "title": "TD Kanadada başqa bankdakı vəsaiti TD hesabına tətbiq vasitəsilə köçürmək imkanı yaradıb",
   "what": "TD tətbiqində müştəri başqa maliyyə qurumundan öz TD hesabına vəsait köçürülməsini bir axında istəyə bilir.",
   "summary": "Müştəri tətbiqdə digər bankı seçir və TD hesabına köçürmə tələb edir; digər bank təsdiq etdikdən sonra vəsait adətən bir neçə saniyə ərzində daxil olur. TD bu funksiya üçün Interac e-Transfer pul tələbi texnologiyasını istifadə edən ilk Kanada banklarından biridir. Funksiya yalnız seçilmiş TD hesab növləri üçün əlçatandır.",
   "impact": "Bank tətbiqində başqa bankdan pul çəkmənin sadələşdirilməsi hesab açılışı və köçürmə təcrübəsi üçün nümunə ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "TD Bank Group (Newswire)",
    "type": "Press-reliz",
    "url": "https://www.newswire.ca/news-releases/la-td-facilite-et-accelere-le-virement-de-fonds-vers-un-compte-td-817479650.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "itau-pay-launch",
   "date": "2026-10-30",
   "co": "Itaú Unibanco",
   "type": "bank",
   "region": "latam",
   "cat": "Onlayn ödəniş",
   "short": "Itaú Pay",
   "title": "Itaú Unibanco onlayn alışlarda kart məlumatı daxil etmədən ödəniş üçün Itaú Pay xidmətini istifadəyə verib",
   "what": "Müştərilər onlayn mağazalarda alışı Itaú tətbiqində tamamlayır və kart məlumatlarını yazmırlar.",
   "summary": "Ödəniş zamanı müştəri hesab qalığından (debet) və ya kreditdən istifadə edə bilir, uyğun müştərilər üçün mağazanın təklif etdiyindən əlavə taksit mümkündür. İlk satıcı Decolar-dır, Raia Drogasil, Localiza, Zig və Ebanx-ın növbəti həftələrdə qoşulacağı bildirilib. Ödəniş infrastrukturunu Itaú şirkəti olan Rede təmin edir və xidmət yalnız onu dəstəkləyən onlayn mağazalarda işləyir.",
   "impact": "Bank tətbiqinə əsaslanan onlayn ödəniş düyməsi Onlayn ödəniş seqmentində izləməyə dəyər bir yanaşmadır.",
   "level": "İzləmə",
   "source": {
    "name": "Tecnoblog",
    "type": "Xəbər nəşri",
    "url": "https://tecnoblog.net/noticias/itau-pay-novo-servico-do-banco-permite-pagar-em-lojas-online-sem-cartao/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "truist-merchant-services",
   "date": "2026-11-03",
   "co": "Truist",
   "type": "bank",
   "region": "na",
   "cat": "Satıcılar üçün xidmətlər",
   "short": "Truist satıcı xidmətləri",
   "title": "Truist satıcılar üçün ödəniş xidmətlərini yeni rəqəmsal qeydiyyat və əlavə alətlərlə genişləndirib",
   "what": "Truist Merchant Services yeni rəqəmsal qeydiyyat təcrübəsi, Merchant Engage alətləri, Clover və onlayn ödəniş üçün Paze əlavə edib.",
   "summary": "Məsləhətçi ilə aparılan yeni qeydiyyat prosesi qərardan icraya qədər müddəti 80 faizədək azaldıb. Merchant Engage avtorizasiya, hesablaşma və hesab çıxarışlarını vahid təcrübədə göstərir. Uyğun istehlakçılar iştirakçı satıcıların onlayn ödənişində mövcud kartlarla məlumatı yenidən daxil etmədən Paze ilə ödəyə bilirlər.",
   "impact": "Satıcı qeydiyyatının sürətləndirilməsi və vahid idarəetmə paneli satıcılar üçün xidmətlər baxımından izləməyə dəyər nümunədir.",
   "level": "İzləmə",
   "source": {
    "name": "Truist",
    "type": "Şirkət açıqlaması",
    "url": "https://media.truist.com/2026-11-03-Truist-significantly-expands-Merchant-Services-capabilities-to-help-businesses-start-faster,-run-smarter-and-grow"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "sofi-usd-polygon",
   "date": "2026-11-12",
   "co": "SoFi",
   "type": "bank",
   "region": "na",
   "cat": "Rəqəmsal valyutalar",
   "short": "SoFiUSD Polygon şəbəkəsində",
   "title": "SoFi Bank tərəfindən buraxılan SoFiUSD stablecoin-i Polygon şəbəkəsində istifadəyə verilib",
   "what": "SoFiUSD Ethereum və Solana-dan sonra Polygon şəbəkəsində də işə düşüb.",
   "summary": "SoFiUSD ABŞ dolları ilə 1:1 nisbətdə dəyişdirilə bilən və milli bank tərəfindən buraxılan stablecoin-dir. SoFi-nin 17 milyondan çox üzvü onu SoFi tətbiqi vasitəsilə Polygon şəbəkəsində ala, saxlaya və dəyişdirə bilir, ayrıca pul kisəsi açmaq və ya əl ilə köçürmə etmək tələb olunmur. Bu barədə Polygon Labs açıqlama verib.",
   "impact": "Bank tərəfindən buraxılan stablecoin-in bir neçə şəbəkədə təklif olunması rəqəmsal valyutalar üzrə izləməyə dəyər bir istiqamətdir.",
   "level": "İzləmə",
   "source": {
    "name": "The Block",
    "type": "Xəbər nəşri",
    "url": "https://theblock.co/news/ecosystems/2026-11-12-sofiusd-goes-live-on-polygon-as-bank-issued-stablecoin-expands-reach-438542"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "capitalone-flight-rebooking",
   "date": "2026-11-18",
   "co": "Capital One",
   "type": "bank",
   "region": "na",
   "cat": "Kartlar",
   "short": "Pulsuz reys dəyişdirmə",
   "title": "Capital One seçilmiş biznes kartı sahiblərinə pozulmuş reysi pulsuz dəyişdirmək imkanı verib",
   "what": "Capital One Business Travel vasitəsilə alınmış uyğun reyslər üçün pulsuz yenidən sifariş xidməti təqdim edilib.",
   "summary": "Ləğv edilmiş və ya üç saatdan çox gecikmiş reysi sərnişin istənilən aviaşirkətdə, hər nəfər üçün 5000 ABŞ dollarına qədər əlavə ödənişsiz dəyişə bilir. Xidmət uyğun reysə ödəniş zamanı avtomatik əlavə olunur və 2027-ci ilin yanvarın sonuna qədər, ehtiyat tükənənədək keçərlidir. Yalnız seçilmiş Capital One Business müştəriləri bundan istifadə edə bilir.",
   "impact": "Kart sahiblərinə əlavə səyahət güzəştlərinin verilməsi kart təkliflərinin rəqabətində izləməyə dəyər bir istiqamətdir.",
   "level": "İzləmə",
   "source": {
    "name": "Capital One",
    "type": "Şirkət açıqlaması",
    "url": "https://www.capitalone.com/about/newsroom/free-flight-rebooking-for-eligible-capital-one-cardholders/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "starling-talk-to-transact",
   "date": "2026-11-13",
   "co": "Starling",
   "type": "bank",
   "region": "eu",
   "cat": "E-cüzdan və tətbiq imkanları",
   "ai": true,
   "short": "Starling səslə ödəniş",
   "title": "Starling müştərilərə səslə danışaraq pul göndərmək imkanı təqdim edib",
   "what": "Starling tətbiqindəki köməkçi süni intellekt əsasında səsli göstərişlə ödənişi qurur, müştəri isə ekrana toxunaraq təsdiqləyir.",
   "summary": "Funksiya Starling Intelligence süni intellekt platforması əsasında işləyir. Fərdi və birgə hesab sahibləri, məsələn, santexnikə 200 funt ödəmək göstərişini səslə və ya mətnlə verə bilir. Bankın açıqlamasına görə, imkan ilin sonuna qədər bütün fərdi müştərilərə yayılacaq; kiçik bizneslər üçün faktura şəklinə əsasən ödəniş funksiyası isə tezliklə gələcək.",
   "impact": "Süni intellektin təklifi: ödənişin səslə və ya mətnlə başladılıb təsdiqlə tamamlanması modeli mobil bank tətbiqləri üçün izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Starling Bank",
    "type": "Şirkət açıqlaması",
    "url": "https://www.starlingbank.com/news/-talk-to-transact-starling-customers-can-use-their-voice-to-send-money"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "starling-business-credit-card",
   "date": "2026-11-06",
   "co": "Starling",
   "type": "bank",
   "region": "eu",
   "cat": "Kartlar",
   "short": "Starling biznes kredit kartı",
   "title": "Starling haqqı olmayan və keşbeki limitsiz biznes kredit kartını bu ay təqdim edəcəyini açıqlayıb",
   "what": "Starling məhdud məsuliyyətli cəmiyyət müştərilərinə 1 faiz limitsiz keşbekli biznes kredit kartı təklif edəcək.",
   "summary": "Bankın açıqlamasına görə, kartın illik haqqı və valyuta mübadiləsi haqqı yoxdur, kredit limiti 2 000 ilə 100 000 funt arasındadır və kart Starling tətbiqində idarə olunur. Erkən giriş tezliklə seçilmiş müştərilərə e-poçt dəvəti ilə açılacaq; ümumi istifadəyə verilmə tarixi göstərilməyib.",
   "impact": "Süni intellektin təklifi: biznes kartlarında keşbek və tətbiqdən idarəetmə kombinasiyası şirkətlərin ödənişləri üzrə rəqib təkliflər kimi izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Starling Bank",
    "type": "Şirkət açıqlaması",
    "url": "https://www.starlingbank.com/news/starling-to-launch-fee-free-business-credit-card-with-uncapped-1-cashback"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "monzo-contactless-limit",
   "date": "2026-11-12",
   "co": "Monzo",
   "type": "bank",
   "region": "eu",
   "cat": "Təhlükəsizlik xidmətləri",
   "short": "Monzo təmassız limit",
   "title": "Monzo təmassız ödənişlərdə standart yığılmış 200 funt limitini ləğv edib",
   "what": "Monzo PIN tələb edən yığılmış limit əvəzinə şübhəli ödənişləri aşkar edən risk əsaslı yoxlamalara keçib.",
   "summary": "Bankın bloquna görə, 100 funtluq tək ödəniş limiti qalır, müştərilərin özlərinin təyin etdiyi limitlər dəyişmir. İki aylıq sınaqda təmassız ödənişlərdə PIN yoxlamaları 54 faiz azalıb, icazəsiz təmassız fırıldaqçılıq dəyər üzrə 30 faiz azalıb. Dəyişiklik tədricən tətbiq olunur və hamıya dərhal açılmayacaq.",
   "impact": "Süni intellektin təklifi: sabit limit əvəzinə risk əsaslı yoxlama yanaşması təmassız ödənişlərdə rahatlıq və təhlükəsizlik balansı baxımından izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Monzo",
    "type": "Şirkətin bloqu",
    "url": "https://monzo.com/blog/removing-default-cumulative-contactless-limit"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "n26-aura",
   "date": "2026-11-19",
   "co": "N26",
   "type": "bank",
   "region": "eu",
   "cat": "Kartlar",
   "short": "N26 Aura hesabı",
   "title": "N26 Almaniyada ayda 55 avro dəyərində yeni premium N26 Aura hesabını təqdim edib",
   "what": "N26 Aura keşbek, lounge girişi, tərəfdaş abunəlikləri və sığorta daxil olan premium bank hesabıdır.",
   "summary": "Açıqlamaya görə, hesab yalnız Almaniyada təklif olunur və uyğun yeni və mövcud şəxsi və biznes müştərilər üçün açıqdır. Fərdi alışlarda ayda 20 avroya qədər 3 faiz keşbek, biznes xərclərində isə 1 faiz limitsiz keşbek, 1 400-dən çox hava limanı lounge-una giriş və səyahət eSIM-i təklif olunur. 2027-ci il fevralın 28-dək qoşulanlara keramik kart pulsuz verilir.",
   "impact": "Süni intellektin təklifi: premium bank paketlərində keşbek, səyahət və abunəlik imkanlarının birləşdirilməsi kart təklifləri üçün izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "N26",
    "type": "Press-reliz",
    "url": "https://n26.com/en-eu/press/press-release/n26-unveils-new-signature-bank-account-n26-aura"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "caixabank-apple-pay-installments",
   "date": "2026-11-02",
   "co": "CaixaBank",
   "type": "bank",
   "region": "eu",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "CaixaBank Apple Pay taksit",
   "title": "CaixaBank müştərilərə fiziki mağazalarda Apple Pay ilə hissə-hissə ödəmək imkanı verib",
   "what": "CaixaBank iPhone ilə mağazada Apple Pay istifadə edən müştərilərə kredit kartı alışlarını hissələrlə ödəmək seçimi təklif edir.",
   "summary": "Bankın açıqlamasına görə, müştəri uyğun CaixaBank və ya imagin kredit kartını seçir və ödənişdən əvvəl və ya sonra 2 ilə 12 ay arası hissələri müəyyən edir. Plana CaixaBank tətbiqində baxmaq və onu idarə etmək olur. Bank özünü bu imkanı mağazada təklif edən ilk İspaniya bankı kimi təqdim edir.",
   "impact": "Süni intellektin təklifi: telefonla ödəniş anında hissə-hissə ödəmə seçimi mağaza ödənişləri üçün izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "CaixaBank",
    "type": "Şirkət açıqlaması",
    "url": "https://www.caixabank.com/es/actualidad/noticias/caixabank-pagar-plazos-apple-pay-tiendas"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "credit-agricole-de-enfuce",
   "date": "2026-11-11",
   "co": "Crédit Agricole",
   "type": "bank",
   "region": "eu",
   "cat": "Kartlar",
   "short": "Crédit Agricole Almaniya kartı",
   "title": "Crédit Agricole Deutschland Visa debet kartlarının buraxılışı üçün Enfuce ilə əməkdaşlıq edib",
   "what": "Almaniyada yeni rəqəmsal bank Enfuce ilə birlikdə hesabla birbaşa bağlı Visa debet kartı təklif edir.",
   "summary": "Məqaləyə görə, Enfuce kartların emitenti və BIN sponsorudur, fiziki kartları isə Giesecke+Devrient istehsal edir. Kart hesab açılan andan istifadə oluna bilir və bankın mobil tətbiqində idarə olunur. Bank artıq fəaliyyətə başlayıb; ilkin məhsullara cari hesab, Visa debet kartı və yığım məhsulları daxildir.",
   "impact": "Süni intellektin təklifi: yeni bankların emitent tərəfdaşla kartı hesab açılan gün təqdim etməsi kart buraxılışı yanaşmaları üçün izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/fintech/news/credit-agricole-deutschland-taps-enfuce-for-visa-debit-card-issuing"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "ing-nl-app-15",
   "date": "2026-11-17",
   "co": "ING",
   "type": "bank",
   "region": "eu",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "ING Niderland tətbiqi",
   "title": "ING Niderlandda tətbiqin 15 illiyi ilə əlaqədar gəlirə uyğun yığım və sahibkarlar üçün yeni imkanlar təqdim edib",
   "what": "ING tətbiqi daxil olan pulun bir hissəsini avtomatik yığan funksiya və sahibkarlar üçün ƏDV yığımı, telefonu ödəniş terminalına çevirən ING Pocket POS imkanlarını əhatə edir.",
   "summary": "Banken.nl məlumatına görə, Inkomen Sparen daxil olan gəlirdən faiz ayırır, kredit kartı idarəetməsi kart məlumatlarına baxmaq, limiti dəyişmək və kartı bloklamaq imkanı verir. Sahibkarlar üçün daxil olan ödənişlərdən ƏDV-ni ayıran funksiya və ING Pocket POS qeyd olunur. Tətbiqin yeni görünüşü əlçatanlığı artırır.",
   "impact": "Süni intellektin təklifi: gəlirə görə avtomatik yığım və telefonla ödəniş qəbulu bank tətbiqləri üçün izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Banken.nl",
    "type": "Xəbər nəşri",
    "url": "https://www.banken.nl/nieuws/27600/ing-app-wordt-15-en-laat-sparen-meebewegen-met-inkomen"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "ing-de-app-wero",
   "date": "2026-11-16",
   "co": "ING",
   "type": "bank",
   "region": "eu",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "ING Almaniya tətbiq yeniləməsi",
   "title": "ING Almaniyada tətbiqə Wero ilə QR kodla ödəniş və zəng yoxlaması imkanlarını əlavə edib",
   "what": "Yenilənmiş ING tətbiqi Wero ilə QR kodla pul göndərmək və qəbul etməyi, həmçinin gələn zəngin bank tərəfindən olub-olmadığını yoxlamağı mümkün edir.",
   "summary": "Mobiflip məlumatına görə, iOS üçün 2026.22.1 versiyası hazırdır və yeni funksiyalar noyabr ərzində tədricən yayılır. Wero üzrə ödəniş sorğularını paylaşmaq, Wero əlaqə məlumatlarını göndərmək və bir Wero pul kisəsində bir neçə hesabı idarə etmək mümkündür. Zəng yoxlaması istifadəçiyə zəng edən nömrənin ING-ə aid olub-olmadığını yoxlamağa kömək edir.",
   "impact": "Süni intellektin təklifi: bank tətbiqində zəng yoxlaması kimi fırıldaqçılığa qarşı alətlər təhlükəsizlik xidmətləri üçün izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Mobiflip",
    "type": "Xəbər nəşri",
    "url": "https://www.mobiflip.de/?p=495390"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "db-commerzbank-dsgv-fraud-jv",
   "date": "2026-11-11",
   "co": "Deutsche Bank",
   "type": "bank",
   "region": "eu",
   "cat": "Təhlükəsizlik xidmətləri",
   "short": "Almaniya fırıldaqçılığa qarşı birgə şirkət",
   "title": "Deutsche Bank, Commerzbank və Alman Əmanət Banklar Assosiasiyası fırıldaqçılığa qarşı birgə şirkət yaradıb",
   "what": "Birgə şirkət maliyyə qurumlarına fırıldaqçılıq hadisələri barədə məlumatı təhlükəsiz və qanuni şəkildə bölüşməyə imkan verəcək.",
   "summary": "Açıqlamaya görə, ilk məhsul fişinq, investisiya və mal fırıldaqçılığının, həmçinin sevgi fırıldaqlarının qarşısının alınmasına yönəlib və hazırda inkişafın qabaqcıl mərhələsindədir. Səhmdarlar infrastrukturu tədricən digər komponentlərə genişləndirməyi, həllləri isə gələcəkdə digər qurumlara təklif etməyi planlaşdırır. Məhsul hələ istifadəyə verilməyib.",
   "impact": "Süni intellektin təklifi: banklar arasında fırıldaqçılıq məlumatının bölüşülməsi modeli təhlükəsizlik xidmətləri baxımından izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Deutsche Bank",
    "type": "Press-reliz",
    "url": "https://www.db.com/news/detail/20261111-commerzbank-deutsche-bank-and-german-savings-banks-association-establish-joint-venture-to-combat-financial-crime?language_id=1"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "caixabank-swift-bizum-global",
   "date": "2026-11-12",
   "co": "CaixaBank",
   "type": "bank",
   "region": "eu",
   "cat": "Pul köçürmələri",
   "short": "CaixaBank beynəlxalq ani köçürmə",
   "title": "CaixaBank Swift tərəfindən koordinasiya edilən beynəlxalq ani fərdi köçürmə layihəsində iştirak edir",
   "what": "Layihə telefon nömrəsi və ya e-poçtla xaricə pul göndərməyə imkan verən ani ödəniş sistemlərini birləşdirməyi hədəfləyir.",
   "summary": "CaixaBank məqaləsinə görə, təşəbbüsdə dünyanın təxminən 40 maliyyə qurumu iştirak edir və CaixaBank İspaniya təmsilçisi kimi mobil ödəniş təcrübəsini təqdim edəcək. Layihə hazırda sınaq konsepsiyası mərhələsindədir və istifadəyə verilmə tarixi açıqlanmayıb.",
   "impact": "Süni intellektin təklifi: ani ödəniş sistemlərinin sərhəddən keçən birləşdirilməsi pul köçürmələri üçün izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "CaixaBank",
    "type": "Şirkət açıqlaması",
    "url": "https://www.caixabank.com/es/esfera/content/bizum-mundial-pagos-internacionales"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "dbs-paylah-china",
   "date": "2026-11-12",
   "co": "DBS",
   "type": "bank",
   "region": "apac",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "PayLah! Çində QR ödənişi",
   "title": "DBS PayLah! istifadəçilərinə Çindəki mağazalarda QR kodla ödəniş imkanı yaradıb",
   "what": "DBS PayLah! tətbiqi ilə Çində Alipay və Weixin Pay tərəfdaşı olan satıcılarda QR kodla ödəniş etmək mümkün olub.",
   "summary": "Xidmət Ant International və TenPay Global ilə əməkdaşlıq əsasında işləyir. İstifadəçi satıcının QR kodunu skan edə və ya tətbiqdə yaranan öz QR kodunu satıcıya göstərə bilər. Xəbərə görə, əməliyyatlara əlavə komissiya tətbiq edilmir, təsdiqdən əvvəl tətbiqdə məbləğ yuanla, məzənnə və Sinqapur dolları ilə yekun məbləğ göstərilir.",
   "impact": "Bank tətbiqinin xarici QR şəbəkələrinə qoşulması səyahət edən müştərilər üçün ayrıca tətbiq tələb etmədən ödəniş imkanı verir. Bu istiqamət yerli QR sistemlərinin sərhədlərarası əlaqəsi baxımından izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Mothership",
    "type": "Xəbər nəşri",
    "url": "https://mothership.sg/2026/11/travellers-can-now-use-dbs-paylah-at-over-100-million-merchants-in-china/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "cimb-octo-qr-nine",
   "date": "2026-11-02",
   "co": "CIMB",
   "type": "bank",
   "region": "apac",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "OCTO tətbiqində xaricdə QR ödənişi",
   "title": "CIMB OCTO tətbiqində xaricdə DuitNow QR ilə ödənişi daha beş ölkəyə genişləndirib",
   "what": "CIMB OCTO istifadəçiləri Çin, Honq Konq, Cənubi Koreya, Filippin və Laosda Alipay+ nişanı olan satıcılarda tətbiq vasitəsilə ödəniş edə bilirlər.",
   "summary": "Bununla xidmət doqquz bazarı əhatə edir, əvvəlki dörd bazar Malayziya, Sinqapur, İndoneziya və Tailanddır. Ödəniş PayNet-in DuitNow QR bağlantısı və Alipay+ vasitəsilə həyata keçirilir, ayrıca tətbiq və ya Alipay+ hesabı lazım deyil. CIMB-nin açıqlamasına görə, 2026-cı ilin sentyabr ayınadək OCTO-da 500 mindən çox sərhədlərarası DuitNow QR əməliyyatı olub və bu göstərici ötən ilə nisbətən 150 faizdən çox artıb.",
   "impact": "Yerli ani ödəniş QR sistemini Alipay+ şəbəkəsinə qoşmaq bank tətbiqində sərhədlərarası ödəniş üçün nümunə ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Star",
    "type": "Xəbər nəşri",
    "url": "https://www.thestar.com.my/business/business-news/2026/11/02/cimb-octo-expands-qr-payment-coverage-to-nine-countries"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "cimb-octo-collect",
   "date": "2026-11-12",
   "co": "CIMB",
   "type": "bank",
   "region": "apac",
   "cat": "Satıcılar üçün xidmətlər",
   "short": "OCTO Collect",
   "title": "CIMB satıcılar üçün vahid ödəniş qəbulu platforması olan OCTO Collect xidmətini istifadəyə verib",
   "what": "OCTO Collect biznes sahiblərinə kart, onlayn bank köçürməsi və e-cüzdan ödənişlərini bir yerdən qəbul etmək imkanı verir.",
   "summary": "CIMB-nin icraçı direktoru xidmətin bu yaxınlarda istifadəyə verildiyini bildirib. Platforma kart ödənişlərini, FPX onlayn bank köçürmələrini və müxtəlif e-cüzdanları vahid API və vahid ödəniş səhifəsi vasitəsilə birləşdirir. Xəbərə görə, onu bir ilə üç ay ərzində tətbiq etmək mümkündür və satışlar real vaxtda idarə panelində göstərilir.",
   "impact": "Bir neçə ödəniş üsulunu tək inteqrasiya ilə birləşdirən bank həlli satıcılar üçün xidmət modelinin nümunəsi kimi izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Star",
    "type": "Xəbər nəşri",
    "url": "https://www.thestar.com.my/news/nation/2026/11/12/cimb-octofests-nationwide-tour-supports-local-businesses"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "nab-square-flexible",
   "date": "2026-11-19",
   "co": "NAB",
   "type": "bank",
   "region": "apac",
   "cat": "Satıcılar üçün xidmətlər",
   "short": "NAB və Square əməkdaşlığı",
   "title": "NAB və Square Avstraliya bizneslərinə vəsaitin hesaba köçürülmə vaxtını seçmək imkanı verən əməkdaşlıq elan ediblər",
   "what": "Əməkdaşlığın ilk funksiyası olan “Flexible transfer” Square satıcılarına gün sonu vaxtını özləri seçməyə imkan verəcək.",
   "summary": "Uyğun NAB biznes müştəriləri həftənin hər günü üçün gün sonu vaxtını müəyyən edir, Square isə bundan 15 dəqiqə sonra mövcud vəsaiti onların NAB biznes hesabına köçürməyə başlayır. Square-in gündəlik köçürmə limiti 5 ilə 50 min Avstraliya dolları arasındadır. Funksiya hələ istifadəyə verilməyib, 2027-ci ilin fevralında açılacaq və maraqlananlar NAB saytında qeydiyyatdan keçə bilərlər.",
   "impact": "Satıcıya vəsaitin hesaba keçmə vaxtına nəzarət vermək pul axınının planlaşdırılması baxımından nəzərə alına bilər.",
   "level": "İzləmə",
   "source": {
    "name": "NAB",
    "type": "Şirkət açıqlaması",
    "url": "https://www.nab.com.au/news/nab-updates/nab-and-square-team-up-to-make-business-simpler"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "kakaobank-apple-pay",
   "date": "2026-11-16",
   "co": "KakaoBank",
   "type": "bank",
   "region": "apac",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "KakaoBank Apple Pay",
   "title": "KakaoBank müştərilərinin kartlarını Apple Wallet-ə əlavə edib Apple Pay ilə ödəməsinə imkan verib",
   "what": "KakaoBank debet kartı və yeniyetmələr üçün “mini” kartı Apple Wallet-ə əlavə edilə bilir.",
   "summary": "Xəbərə görə, bu, Koreyada Hyundai Card-dan sonra Apple Pay təqdim edən ilk yerli addımdır. Ödəniş iPhone və ya Apple Watch ilə təmassız terminallarda, həmçinin onlayn və tətbiqdaxili alışlarda mümkündür. Kart nömrəsi cihazda və Apple serverlərində saxlanmır, hər cihaza ayrıca şifrələnmiş token verilir.",
   "impact": "Rəqəmsal bankın kartlarının Apple Wallet-ə əlavəsi telefonla təmassız ödənişin yayılmasının nümunəsi kimi izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Bizwatch",
    "type": "Xəbər nəşri",
    "url": "https://news.bizwatch.co.kr/article/finance/2026/11/16/0031"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "ccb-wechat-visitors",
   "date": "2026-11-19",
   "co": "China Construction Bank",
   "type": "bank",
   "region": "apac",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "CCB və WeChat Pay xarici qonaqlar üçün QR",
   "title": "China Construction Bank Şençen filialı WeChat Pay ilə xarici qonaqlar üçün sərhədlərarası QR ödəniş xidməti yaradıb",
   "what": "Xarici qonaqlar öz xarici rəqəmsal cüzdanları ilə Çin satıcılarının QR kodunu skan edərək ödəyə bilirlər.",
   "summary": "Xidmət China Construction Bank-ın Şençen filialı və WeChat Pay əməkdaşlığı ilə yaradılıb. Qonaqlar əlavə ödəniş tətbiqi yükləməli və ya Çin bank kartı bağlamalı deyil. Valyuta konvertasiyasını və hesablaşmanı bank həyata keçirir.",
   "impact": "Xarici turistlərin mövcud cüzdanları ilə yerli QR şəbəkəsində ödəməsi qəbul tərəfində bank və ödəniş sisteminin əməkdaşlığının nümunəsidir.",
   "level": "İzləmə",
   "source": {
    "name": "China Daily Hong Kong",
    "type": "Xəbər nəşri",
    "url": "https://www.chinadailyhk.com/article/642895"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "shinhan-bankplus",
   "date": "2026-11-11",
   "co": "Shinhan Bank",
   "type": "bank",
   "region": "apac",
   "cat": "Şirkətlərin ödənişləri",
   "short": "Shinhan Bank+ B2B krediti",
   "title": "Shinhan Bank korporativ kartla ödənişə bağlı avtomatik kredit verən “Bank+” məhsulunu istifadəyə verib",
   "what": "Şirkət B2B tədarük platformasında Shinhan korporativ debet kartı ilə ödəniş edəndə ödənilən məbləğ üçün xüsusi kredit avtomatik açılır.",
   "summary": "Bank bunu Koreyada ilk belə məhsul adlandırır. Ayrıca kredit müraciəti lazım deyil, vəsait yalnız real mal alışı zamanı istifadə olunur və kredit güzəştli faizlə verilir. Kart ödənişinin 0,5 faizi bal kimi qaytarılır. İlk tərəfdaş platforma eSteel4U polad distribusiya platformasıdır, bank əməkdaşlığı digər B2B platformalara genişləndirməyi planlaşdırır.",
   "impact": "Kart ödənişini şirkət kreditləşməsi ilə birləşdirən bu yanaşma B2B ödənişlərində bank məhsulu kimi izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Digital Today",
    "type": "Xəbər nəşri",
    "url": "https://www.digitaltoday.co.kr/en/view/123437/shinhan-bank-launches-bankplus-b2b-card-payment-linked-loan"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "sc-hk-tokenised-deposits",
   "date": "2026-11-02",
   "co": "Standard Chartered",
   "type": "bank",
   "region": "apac",
   "cat": "Rəqəmsal valyutalar",
   "short": "Honq Konqda blokçeyn əsaslı depozit",
   "title": "Standard Chartered Honq Konqda şirkətlər üçün blokçeyn əsaslı depozit xidmətini istifadəyə verib",
   "what": "Xidmət şirkət müştərilərinə adi bank depozitlərini rəqəmsal xəzinədarlıq və investisiya əməliyyatlarında istifadə etmək imkanı verir.",
   "summary": "Bank Honq Konqu qrupda bu xidməti təklif edən ilk bazar adlandırır, sonradan digər bazarlara genişləndirmək niyyətindədir. Xidmət bankın öz blokçeyn infrastrukturunda və HKMA-nın EnsembleTX platformasında işləyir. Banklararası hesablaşma həftənin yeddi günü 24 saat mərkəzi bank puluna əsasən aparılır. China AMC, Finloop və PantherTrade artıq real əməliyyatlar həyata keçirib.",
   "impact": "Depozitlərin blokçeyn üzərində real vaxtda köçürülməsi korporativ ödənişlər üçün istiqamət kimi izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Standard Chartered",
    "type": "Press-reliz",
    "url": "https://www.sc.com/en/press-release/standard-chartered-launches-tokenised-deposits-in-hong-kong/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "bochk-xtransfer",
   "date": "2026-11-02",
   "co": "Bank of China (Hong Kong)",
   "type": "bank",
   "region": "apac",
   "cat": "Şirkətlərin ödənişləri",
   "short": "BOCHK və XTransfer əməkdaşlığı",
   "title": "Bank of China (Hong Kong) və XTransfer xarici ticarət şirkətləri üçün ödəniş xidmətləri üzrə əməkdaşlıq müqaviləsi imzalayıb",
   "what": "Tərəflər beynəlxalq ticarətlə məşğul olan bizneslərə qlobal toplama, ödəniş və valyuta mübadiləsi xidmətləri təklif etməyi planlaşdırırlar.",
   "summary": "BOCHK sərhədlərarası hesablaşma və valyuta əməliyyatları imkanlarını (o cümlədən Honq Konqda yuan klirinq bankı rolunu), XTransfer isə B2B hesablaşma şəbəkəsini və risk idarəetmə sistemini təqdim edir. Elan edilən məqsədlər xərcləri azaltmaq, səmərəliliyi və uyğunluğu artırmaqdır. Xidmətlərin hələ istifadəyə verildiyi bildirilmir, əməkdaşlıq planlaşdırılan mərhələdədir.",
   "impact": "Bank və B2B ödəniş platformasının birgə xidməti sərhədlərarası ticarət ödənişləri üçün model kimi izlənilə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/xtransfer-and-bank-of-china-hong-kong-partner-on-trade-payments"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "isbank-ispay-renewed",
   "date": "2026-11-03",
   "co": "İş Bankası",
   "type": "bank",
   "region": "tme",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "İşPay yeniləndi",
   "title": "İş Bankası İşPay xidmətini yeni imkanlarla yeniləyib",
   "what": "İş Bankası İşPay xidmətində müştərilərə kredit limitlərini görmək və seçdikləri məbləği İşPay balansına yükləmək imkanı verib.",
   "summary": "İşCep tətbiqindəki İşPay bölməsində müştərilər alışdan əvvəl İhtiyac Krediti və Taksitli Ek Hesab limitlərinə baxa, uyğun məbləğ və müddət seçərək balansı yükləyə və balansı izləyə bilirlər. İşPay-də Anında Alışveriş Krediti, Taksitli Ek Hesab, kredit kartı və havale seçimləri tərəfdaş onlayn saytlarda və fiziki mağazalarda istifadə olunur. Noyabr ayı üçün seçilmiş sahələrdə xərclənən balansa 25 000 lirəyədək nağd geri ödəmə kampaniyası da var.",
   "impact": "Alış üçün kredit limitini və ödəniş seçimlərini bir tətbiqdə birləşdirmək ideyası Azərbaycan bazarı üçün də izləməyə dəyər ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "İş Bankası",
    "type": "Şirkət açıqlaması",
    "url": "https://www.isbank.com.tr/bankamizi-taniyin/ispay-yenilendi-kasim-alisverisleri-kolaylasti"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "airtel-money-comviva-mw-tz",
   "date": "2026-11-19",
   "co": "Airtel Money",
   "type": "wallet",
   "region": "af",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "Airtel Money platforması",
   "title": "Airtel Money Malavi və Tanzaniyada mobil pul platformasını yeniləyib",
   "what": "Airtel Money Comviva şirkətinin mobiquity Pay həlli əsasında Malavi və Tanzaniyada yenilənmiş mobil pul platformasını istifadəyə verib.",
   "summary": "Yenilənmiş platforma USSD, mobil tətbiq və tərəfdaş kanalları əhatə edir. Düyməli telefon istifadəçiləri üçün pul göndərmə, hesabı artırma və satıcıya ödəniş kimi əməliyyatlar sadələşdirilmiş USSD menyusu ilə daha tez görülür. Şirkət bu platforma ilə yeni məhsul və təkliflərin daha tez təqdim ediləcəyini bildirib.",
   "impact": "Düyməli telefonlar üçün sadə menyu yanaşması geniş auditoriyaya çatmaq baxımından izləməyə dəyər ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "PR Newswire (Comviva və Airtel Money)",
    "type": "Press-reliz",
    "url": "https://www.prnewswire.com/news-releases/airtel-money-renforce-lexperience-de-paiement-au-malawi-et-en-tanzanie-grace-a-mobiquity-pay-de-comviva-302945315.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "miden-visa-commercial-cards",
   "date": "2026-11-19",
   "co": "Miden",
   "type": "other",
   "region": "af",
   "cat": "Şirkətlərin ödənişləri",
   "short": "Miden və Visa kartları",
   "title": "Miden Afrika şirkətləri üçün virtual Visa korporativ kartları təqdim edib",
   "what": "Nigeriyanın Miden şirkəti Visa ilə əməkdaşlıq edərək orta və iri bizneslərə virtual Visa korporativ kartları vermək imkanı yaradıb.",
   "summary": "Miden platforması vasitəsilə şirkətlər işçilər, komandalar, layihələr, təchizatçılar və səyahətlər üçün virtual kart buraxa bilir. Platforma kartların idarə olunmasını, izlənməsini, avtomatik uzlaşdırmanı və xərc limitlərini təmin edir. Kartları iştirakçı maliyyə qurumları buraxır.",
   "impact": "Korporativ virtual kartların xərc limitləri ilə idarə olunması biznes müştəriləri üçün faydalı istiqamət kimi izlənə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/miden-partners-with-visa-on-commercial-cards-for-african-businesses"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "opay-shield-pay",
   "date": "2026-11-23",
   "co": "OPay",
   "type": "wallet",
   "region": "af",
   "cat": "Təhlükəsizlik xidmətləri",
   "short": "OPay Shield Pay",
   "title": "OPay onlayn alışları təhlükəsiz etmək üçün Shield Pay xidmətini istifadəyə verib",
   "what": "OPay alıcının pulunu satıcı razılaşdırılmış şərtləri yerinə yetirənə qədər saxlayan Shield Pay xidmətini təqdim edib.",
   "summary": "Xidmətdən istifadə üçün alıcı və satıcının hər ikisinin OPay hesabı olmalıdır. Satıcı ödəniş sorğusu göndərir, vəsait ayrıca Shield Pay balansında saxlanılır və satıcı çatdırılma təsdiqini yüklədikdən sonra alıcı təsdiq verir. Alıcı əməliyyatı tamamlanmış kimi işarələdikdən sonra 15 gün ərzində mübahisə qaldıra bilər.",
   "impact": "Onlayn alışlarda vəsaitin təsdiq gələnə qədər saxlanması fırıldaqçılığa qarşı model kimi izlənə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Techpoint Africa",
    "type": "Xəbər nəşri",
    "url": "https://techpoint.africa/insight/shield-pay-disrupt-escrow-market/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "birbank-cinemastercard",
   "date": "2026-11-04",
   "co": "Birbank (Kapital Bank)",
   "type": "bank",
   "region": "cis",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "Birbank kino bileti",
   "title": "Bir ekosistemi və CineMastercard Birbank tətbiqində kino bileti almaq üçün əməkdaşlıq elan edib",
   "what": "Bir ekosistemi və CineMastercard kino biletlərinin Birbank tətbiqindən alınması üçün əməkdaşlığı elan edib.",
   "summary": "Elan edilən xidmət çərçivəsində istifadəçilər tətbiqdən çıxmadan filmlərə və seanslara baxa, interaktiv xəritədən yer seçə və ödəniş edə biləcək. Biletlər tətbiqdə dərhal təqdim ediləcək. Xidmət hələ istifadəyə verilməyib: texniki inteqrasiya və sınaqlar başa çatdıqdan sonra 2026-cı ilin sonunadək işə düşməsi planlaşdırılır.",
   "impact": "Süni intellektin təklifi: kino bileti kimi gündəlik xərcləri tətbiqin içində toplamaq istifadəçilərin tətbiqə qayıtma sayını artıra bilər. Xidmət açılandan sonra istifadəni izləmək məqsədəuyğundur.",
   "level": "Orta",
   "source": {
    "name": "Trend",
    "type": "Xəbər nəşri",
    "url": "https://trend.az/azerbaijan/4242605.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "birbank-statement",
   "date": "2026-11-25",
   "co": "Birbank (Kapital Bank)",
   "type": "bank",
   "region": "cis",
   "cat": "E-cüzdan və tətbiq imkanları",
   "short": "Birbank çıxarış",
   "title": "Birbank müştərilərə bank çıxarışını tətbiqdən özləri yaratmaq imkanı verib",
   "what": "Birbank tətbiqində müştərilər bank çıxarışını PDF formatında özləri yarada bilirlər.",
   "summary": "Çıxarış tətbiqin çat bölməsindən, əməliyyatlar tarixçəsindən və ya kartın menyusundan sifariş edilir. Hesab, 1, 3, 6, 12 və ya 36 aylıq dövr, əməliyyat növü və sənədin dili seçilir. Xidmət pulsuzdur, çıxarış bir neçə dəqiqəyə hazır olur və bankın rəqəmsal möhürü ilə təqdim edilir.",
   "impact": "Süni intellektin təklifi: filiala getmədən rəsmi çıxarış almaq viza, kredit və hesabat üçün sənəd hazırlayan müştərilərin vaxtına qənaət edir və tətbiqin gündəlik istifadəsini artırır.",
   "level": "Yüksək",
   "source": {
    "name": "Birbank",
    "type": "Şirkət açıqlaması",
    "url": "https://birbank.az/en/news/a-new-digital-feature-from-birbank-generate-your-bank-statement-yourself"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "abb-azal-miles-business",
   "date": "2026-11-17",
   "co": "ABB",
   "type": "bank",
   "region": "cis",
   "cat": "Kartlar",
   "short": "ABB biznes kartı",
   "title": "ABB biznes xərcləri üçün AZAL Miles Business kartlarını təqdim edib",
   "what": "ABB şirkətlər, fərdi sahibkarlar və onların işçiləri üçün biznes xərclərinə görə AZAL millərini toplayan kartlar buraxıb.",
   "summary": "Kartlarla ödənilən biznes xərclərinə görə AZAL uçuş milləri şirkətin və ya işçinin AZAL Miles hesabına yazılır. Millər uçuş biletləri, kabinin yüksəldilməsi və digər üstünlüklər üçün istifadə edilə bilər. Kartların müddəti beş ildir, xoş gəldin bonusu 9 000 milə qədərdir, kart kateqoriyasından asılı olaraq sürətli keçid, aeroport transferi və lounge xidməti təqdim edilir.",
   "impact": "Süni intellektin təklifi: korporativ kartlarda mil mükafatı biznes müştərilərin xərclərini bir bankda cəmləməsi üçün stimul yarada bilər. Rəqiblərin oxşar təkliflərini izləmək məqsədəuyğundur.",
   "level": "Orta",
   "source": {
    "name": "Trend",
    "type": "Xəbər nəşri",
    "url": "https://www.trend.az/azerbaijan/4247279.html"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "ameriabank-moneysend",
   "date": "2026-11-18",
   "co": "Ameriabank",
   "type": "bank",
   "region": "cis",
   "cat": "Pul köçürmələri",
   "short": "Ameriabank MoneySend",
   "title": "Ameriabank xaricdəki banklar tərəfindən buraxılmış Mastercard kartlarına beynəlxalq köçürmə xidmətini təqdim edib",
   "what": "Ameriabank müştəriləri xaricdəki Mastercard kartlarına kart nömrəsi ilə pul köçürə bilirlər.",
   "summary": "Tam rəqəmsal xidmət tətbiqdəki “Karta köçürmə” funksiyası vasitəsilə işləyir və Mastercard MoneySend əsasında köçürmələri dəstəkləyir. Bankın elanına görə, xidmətlə bağlı tarif dəyişiklikləri 25 noyabr 2026-cı il tarixindən qüvvəyə minib. Limitlər və komissiyalar elanın əsas mətnində göstərilməyib.",
   "impact": "Süni intellektin təklifi: kart nömrəsi ilə sərhədlərarası köçürmə bölgədə izlənilə biləcək bir imkandır.",
   "level": "İzləmə",
   "source": {
    "name": "Ameriabank",
    "type": "Şirkət açıqlaması",
    "url": "https://ameriabank.am/en/media-room/articleid/9422/moneysend"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "kg-elpay",
   "date": "2026-11-06",
   "co": "Qırğızıstan Banklararası Prosessinq Mərkəzi",
   "type": "other",
   "region": "cis",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "Elpay sürətli ödəniş",
   "title": "Qırğızıstan Banklararası Prosessinq Mərkəzi Elpay sürətli ödəniş sistemini təqdim edib",
   "what": "Elpay sistemi şirkətlər arasında ani köçürmələri, vahid QR kodla ödənişi və telefon nömrəsi ilə köçürməni təmin edir.",
   "summary": "Sistem 6 noyabr 2026-cı ildə Bişkekdə keçirilən FinConference tədbirində təqdim edilib. Köçürmələr gecə-gündüz, həftə sonları və bayram günləri də mümkündür, telefon nömrəsi ilə köçürmədə göndərməzdən əvvəl alıcının adı göstərilir və bank seçilə bilir; vahid QR kodla ödəniş isə satıcıya xidmət göstərən bankdan asılı olmayaraq mümkündür. Beş kommersiya bankı Elpay mühitinə keçid prosesindədir; Qazaxıstanla QR ödənişlərinin qarşılıqlı qəbulu üzrə işlərin 2026-cı ilin sonunadək tamamlanması, Özbəkistan və Türkiyə ilə isə ödəniş əməkdaşlığının hazırlanması nəzərdə tutulur.",
   "impact": "Süni intellektin təklifi: regionda milli QR sistemlərinin bir-birinə qoşulması Azərbaycan bazarı üçün də vacibdir. Birləşmə irəlilədikcə izləmək məqsədəuyğundur.",
   "level": "İzləmə",
   "source": {
    "name": "Economist.kg",
    "type": "Xəbər nəşri",
    "url": "https://economist.kg/en/kyrgyzstan-unveils-new-elpay-fast-payment-system.md"
   },
   "status": "Təsdiqlənib"
  },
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
   "impact": "Hissə-hissə ödənişin ödəniş platformasına birbaşa daxil edilməsi satıcılar üçün bu seçimi tətbiq etməyi asanlaşdırır. Bu, Birbank və m10 üçün oxşar tərəfdaşlıq modeli baxımından izlənə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Digital Transactions",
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
   "impact": "Stablecoin vasitəsilə ölkələrarası köçürmələr gələcəkdə Birbank və m10 üçün tərəfdaşlıq imkanı yarada bilər. Bu sahə tənzimləmə baxımından da diqqətdə saxlanılmalıdır.",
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
   "impact": "m10 kimi pul kisəsi tətbiqləri üçün başqa ölkələrin pul kisələri ilə qarşılıqlı işləmək gələcək inkişaf istiqaməti ola bilər.",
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
   "impact": "Maaşın rəqəmsal pul kisəsinə köçürülməsi m10 üçün korporativ müştərilərlə əməkdaşlıq ideyası ola bilər.",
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
   "impact": "Dostlar arasında hesabın bölüşdürülməsi gündəlik ehtiyacdır. Bu, m10 üçün sadə və faydalı funksiya ideyasıdır.",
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
   "impact": "Səyahət edən müştərilər baxımından pul kisələrinin ölkələrarası işləməsi m10 üçün uzunmüddətli ideya ola bilər.",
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
   "impact": "Bu addım Azərbaycanın Ani Ödənişlər Sistemi (AÖS) üçün oxşar köməkçi və təhlükəsizlik alətlərinə nümunə ola bilər. Bu, Birbank və m10 üçün də birbaşa müqayisə imkanı yaradır.",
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
   "impact": "Bu, yerli rəqibin birbaşa addımıdır. m10 və Birbank üçün onlayn ödəniş təcrübəsini müqayisə etmək vacibdir.",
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
   "impact": "Əsas əmək miqrasiyası marşrutlarında ani köçürmə xidməti m10 üçün imkan sahəsidir.",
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
   "impact": "Sadə fiziki ödəniş aksesuarı gənc istifadəçilər üçün m10 məhsulu ideyası ola bilər.",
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
   "impact": "Pul kisəsini bank hesabı ilə avtomatik balanslaşdırmaq m10 və Birbank arasında birgə funksiya ideyasıdır.",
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
   "impact": "Telefonu terminala çevirmək və xaricdə QR ödənişi m10 üçün ideya mənbəyidir.",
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
   "impact": "Süni intellektli pul kisəsi funksiyaları m10 yol xəritəsində uzunmüddətli ideya ola bilər.",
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
   "impact": "Yalnız məlumat verən süni intellekt köməkçisi Birbank və m10 üçün aşağı riskli ilk addım ola bilər.",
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
   "impact": "Yeni miqrasiya marşrutlarında ani köçürmə tərəfdaşlıqları m10 üçün nümunədir.",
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
   "impact": "Kartsız istifadəçilər üçün pul kisəsindən abunə ödənişi m10 üçün tərəfdaşlıq imkanıdır.",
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
  },
  {
   "id": "mastercard-travelport-agentic-flight",
   "date": "2026-11-12",
   "co": "Mastercard",
   "type": "other",
   "region": "global",
   "cat": "Onlayn ödəniş",
   "ai": true,
   "short": "Mastercard: süni intellektlə aviabilet alışı",
   "title": "Mastercard və Travelport süni intellekt vasitəsilə aviabiletin axtarışını və ödənişini canlı sınaqda tamamlayıb",
   "what": "Süni intellekt köməkçisi müştərinin təsdiqi ilə uçuşu seçib, ödənişi edib və bileti verib; kart nömrəsini görməyib.",
   "summary": "Sınaqda Travelport aviaşirkətin canlı təklifini təqdim edib, Mastercard ödənişi şifrələnmiş əvəzedici kodla təsdiqləyib, Basis Theory isə kart məlumatlarını təhlükəsiz saxlayıb. Müştərinin təsdiq etdiyi uçuş və qiymət ödənişlə əlaqələndirilib: məlumatlar uyğun gəlməsəydi, ödəniş icra olunmayacaqdı. Aviaşirkət satıcı qismində qalıb. Geniş istifadəyə verilmə tarixi açıqlanmayıb.",
   "impact": "Süni intellekt vasitəsilə ödənişlərdə müştərinin razılığının yoxlanılması Birbank və m10 üçün gələcəkdə nəzərdən keçirilə biləcək təhlükəsizlik yanaşmasıdır.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/travelport-and-mastercard-complete-live-agentic-flight-booking"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "klarna-ai-concierge",
   "date": "2026-11-17",
   "co": "Klarna",
   "type": "other",
   "region": "global",
   "cat": "E-cüzdan və tətbiq imkanları",
   "ai": true,
   "short": "Klarna şəxsi süni intellekt köməkçisi təqdim edib",
   "title": "Klarna alış-veriş və gündəlik işlərdə kömək edən şəxsi süni intellekt köməkçisini təqdim edib",
   "what": "Köməkçi rezervasiya edir, məktub cavabları hazırlayır, alış-verişdə kömək edir və ad günlərini xatırladır.",
   "summary": "Klarna köməkçini rübün nəticələrini açıqladığı çıxışda elan edib. Xidmətlə mətn mesajı, WhatsApp və iMessage vasitəsilə yazışmaq olar. Köməkçi alışı özü tamamlamır: hər ödənişi insan təsdiqləməlidir, ödəniş Klarna üsulu və ya debet kartla aparılır. Xidmət hələlik gözləmə siyahısı ilə dəvət əsasında açılır, geniş istifadə tarixi açıqlanmayıb.",
   "impact": "Tətbiqdə ödənişdən əlavə gündəlik işlərdə kömək edən köməkçi Birbank və m10 üçün istifadəçinin tətbiqə qayıtma sayını artıran istiqamət ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Banking Dive",
    "type": "Xəbər nəşri",
    "url": "https://www.bankingdive.com/news/klarna-launches-ai-concierge/875099/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "frasers-plus-virtual-visa",
   "date": "2026-11-27",
   "co": "Frasers Group və Visa",
   "type": "other",
   "region": "eu",
   "cat": "Kartlar",
   "short": "Frasers Plus virtual Visa kartı",
   "title": "Frasers Group və Visa Böyük Britaniyada Frasers Plus virtual Visa kartını təqdim edib",
   "what": "Kart ödənişi, hissə-hissə ödəniş və bal toplamanı bir hesabda birləşdirir; Apple Wallet və Google Wallet ilə də işləyir.",
   "summary": "Müştərilər Visa qəbul edilən hər yerdə kartla ödəyib bal qazana bilir, balları Frasers qrupunun mağazalarında və tərəfdaşlarında istifadə edə bilir. Uyğun müştərilər kartı ayrıca müraciət etmədən Frasers Plus tətbiqində şərtləri qəbul etməklə aktivləşdirəcək. İlk mərhələnin 2027-ci ilin əvvəlində başlaması gözlənilir, yəni kart hələ istifadəyə verilməyib.",
   "impact": "Kartı, hissə-hissə ödənişi və bal sistemini bir tətbiqdə birləşdirmək Birbank və m10 üçün oxşar təklif modeli baxımından izlənə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/frasers-group-and-visa-launch-frasers-plus-virtual-visa-card"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "pine-labs-ai-assistants",
   "date": "2026-11-27",
   "co": "Pine Labs",
   "type": "other",
   "region": "apac",
   "cat": "Satıcılar üçün xidmətlər",
   "ai": true,
   "short": "Pine Labs satıcılar üçün süni intellekt köməkçiləri",
   "title": "Pine Labs Hindistanda kiçik satıcılar üçün iki süni intellekt köməkçisini təqdim edib",
   "what": "Satıcı satış və ödəniş məlumatları barədə suallara cavab ala, reklam kampaniyasını təsdiq edərək işə sala bilir.",
   "summary": "Pine Labs One tətbiqinə əlavə edilən “Guide” satış, ödəniş, qaytarma və hesablaşma məlumatlarını bir yerdə göstərir. “Marketer Agent” isə satıcının məqsədinə görə reklam kampaniyası hazırlayır və pul xərclənməzdən əvvəl təsdiq tələb edir. Xidmət Hindistanda milyonlarla satıcı üçün tədricən açılır.",
   "impact": "Satıcılara ödəniş məlumatlarını sadə dildə izah edən köməkçi Birbank və m10 üçün satıcı xidmətlərini inkişaf etdirmək baxımından faydalı ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/pine-labs-launches-guide-and-marketer-agent-ai-agents-for-smbs"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "remitly-global-card-domestic",
   "date": "2026-11-04",
   "co": "Remitly",
   "type": "other",
   "region": "na",
   "cat": "Pul köçürmələri",
   "short": "Remitly Global Card ABŞ-da pul göndərmə və tələb etmə",
   "title": "Remitly Global Card-ı ABŞ-da bütün uyğun müştərilərə açıb və ölkə daxilində pul göndərmə və tələb etmə imkanı əlavə edib",
   "what": "Müştərilər kartın balansından digər Global Card sahiblərinə pul göndərə və ya onlardan pul tələb edə bilir.",
   "summary": "Pul mətn mesajı ilə də göndərilə bilir; tələb keçidini Global Card müştərisi olmayan şəxsə də göndərmək olar, o, qeydiyyatdan keçərək ödənişi tamamlayır. Kart əvvəl dəvət əsasında verilirdi, indi ABŞ-da bütün uyğun müştərilər üçün əlçatandır.",
   "impact": "Kart daxilində pul göndərmə və tələb etmə imkanı Birbank və m10 üçün istifadəçilərin ayrıca tətbiqə ehtiyacını azaldan funksiya baxımından izlənə bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Remitly",
    "type": "Şirkət açıqlaması",
    "url": "https://ir.remitly.com/news-releases/news-release-details/remitly-global-card-expands-nationwide-adds-ability-send-and"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "visa-recurrent-kiwibank",
   "date": "2026-11-19",
   "co": "Visa və Kiwibank",
   "type": "other",
   "region": "apac",
   "cat": "Kartlar",
   "short": "Visa Recurrent: abunələrin idarəsi",
   "title": "Visa abunə ödənişlərinin bank tətbiqində idarə olunması üçün Visa Recurrent xidmətini təqdim edib",
   "what": "Müştərilər kartla təkrarlanan ödənişlərini bankın rəqəmsal kanallarında bir yerdə görə və idarə edə biləcək.",
   "summary": "Visa Recurrent xidməti müştəriyə bankın mobil tətbiqində və internet bankçılıqda təkrarlanan ödənişləri görməyə və dəstəklənən əməliyyatları etməyə imkan verir. Satıcılar müştəri əməliyyat apardıqda vaxtında bildiriş ala və onu birbaşa öz səhifəsinə yönləndirə bilir. Yeni Zelandiyanın Kiwibank bankı xidməti mobil tətbiqinə və internet bankçılığa əlavə edib. Visa tərəfindən dünyada ilk buraxılış bankı seçilib. Xidmət 19 noyabr 2026-cı il tarixindən Asiya-Sakit okean regionunda iştirak edən maliyyə qurumları üçün əlçatandır.",
   "impact": "Birbank və m10 üçün müştərilərə abunə ödənişlərini tətbiqdə bir yerdə göstərmək imkanının nəzərdən keçirilməsi faydalı ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Fintech News Singapore",
    "type": "Xəbər nəşri",
    "url": "https://fintechnews.sg/141734/singapore-fintech-festival-2026/visa-recurrent-subscription-management-kiwibank/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "adyen-klarna-agentic-checkout",
   "date": "2026-11-23",
   "co": "Adyen və Klarna",
   "type": "other",
   "region": "eu",
   "cat": "Onlayn ödəniş",
   "ai": true,
   "short": "Adyen: süni intellektlə alışda Klarna",
   "title": "Adyen satıcılarına süni intellektin etdiyi alışlarda Klarna ilə ödəniş imkanı verib",
   "what": "Alıcı üçün süni intellekt alış edəndə Klarna ilə ödəmək mümkün olub; alıcı hər alışı özü təsdiqləyir.",
   "summary": "Adyen Agentic xidməti vasitəsilə süni intellekt alıcı adından alış edəndə alıcı Klarna ilə ödəməyi seçə bilir. Klarna bu xidmətdə kartdan başqa ilk ödəniş üsuludur. Satıcı Klarnanı Adyen vasitəsilə artıq qəbul edirsə, əlavə inteqrasiya olmadan onu yandıra bilər. Alıcı satıcının təklif etdiyi eyni seçimləri, yəni tam ödənişi, faizsiz hissə-hissə ödənişi və ya kreditləşməni görür. Adyen Klarnanın açıq spesifikasiyası əsasında bu imkanı işə salan ilk ödəniş xidməti təminatçısıdır.",
   "impact": "Birbank və m10 üçün süni intellektlə alışlarda kartdan başqa ödəniş üsullarının da təklif oluna bilməsi izləmək üçün faydalı ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/adyen-adds-klarna-as-a-non-card-method-for-ai-agent-checkout"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "visa-dtcpay-stablecoin-prefunding",
   "date": "2026-11-18",
   "co": "Visa və dtcpay",
   "type": "other",
   "region": "apac",
   "cat": "Rəqəmsal valyutalar",
   "short": "Visa: stablecoin ilə sərhəddən kənar köçürmə",
   "title": "Visa Asiya-Sakit okean regionunda Visa Direct ilə köçürmələrin stablecoin ilə maliyyələşdirilməsini sınaqdan keçirir",
   "what": "dtcpay şirkəti dəstəklənən stablecoin-lərdən Visa Direct ilə sərhəddən kənar köçürmələrə əvvəlcədən vəsait ayırmaq üçün istifadə edəcək.",
   "summary": "Visa uyğun gələn Asiya-Sakit okean müştərilərinə Visa Direct vasitəsilə sərhəddən kənar köçürmələri stablecoin ilə maliyyələşdirməyə imkan verməyi planlaşdırır. Sınaq tərəfdaşı dtcpay şirkətidir. Köçürmənin alıcısı vəsaiti yenə də adi pulla alır. Xidmətin 2026-cı ilin oktyabrında ABŞ-da Inyo Global ilə kommersiya istifadəsinə keçdiyi bildirilir. Asiya-Sakit okeanda xidmət dtcpay ilə sınaq şəklində başlayır.",
   "impact": "Birbank və m10 üçün xaricə köçürmələrdə stablecoin ilə maliyyələşdirmənin yayılmasının izlənməsi faydalı ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "Fintech News Singapore",
    "type": "Xəbər nəşri",
    "url": "https://fintechnews.sg/141598/digitalassets/visa-stablecoin-prefunding-asia-pacific/"
   },
   "status": "Təsdiqlənib"
  },
  {
   "id": "uob-tmrw-china-qr",
   "date": "2026-11-13",
   "co": "UOB",
   "type": "bank",
   "region": "apac",
   "cat": "Mağazada QR kod və telefonla ödəniş",
   "short": "UOB TMRW: Çində QR ödənişi",
   "title": "UOB TMRW tətbiqinə Çində QR ilə ödəniş imkanını ilin sonunadək əlavə edəcəyini açıqlayıb",
   "what": "Sinqapur bankının müştəriləri Çində 100 milyondan çox satış nöqtəsində tətbiqdən QR kodu oxudaraq ödəyə biləcək; xidmət hələ istifadəyə verilməyib.",
   "summary": "UOB bank TMRW tətbiqinə Çin səfəri üçün QR ilə ödəniş əlavə edəcəyini açıqlayıb. Xidmət NETS, Alipay+, UnionPay International və Weixin Pay şəbəkələrini əhatə edəcək, bank üçün inzibati haqq tutulmayacaq. Xidmətin 2026-cı ilin sonunadək işə düşməsi planlaşdırılır. Bank eyni zamanda UnionPay kartını yeniləyib: kart dünyada xarici valyuta haqqı tutmur və Apple Pay ilə Google Pay-ə əlavə oluna bilir.",
   "impact": "Birbank və m10 üçün xarici turistlər və öz müştərilərinin xaricdə QR ilə ödəməsi istiqamətində oxşar əməkdaşlıqların nəzərdən keçirilməsi faydalı ola bilər.",
   "level": "İzləmə",
   "source": {
    "name": "The Paypers",
    "type": "Xəbər nəşri",
    "url": "https://thepaypers.com/payments/news/uob-to-add-qr-payments-for-china-travel-in-tmrw-app"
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
  },
  {
   "when": "2026-cı ilin sonunadək",
   "d": "2026-12-31",
   "co": "Birbank (Kapital Bank)",
   "title": "Birbank tətbiqində kino bileti satışı başlayacaq",
   "what": "Bir ekosistemi və CineMastercard texniki inteqrasiya və sınaqdan sonra xidməti 2026-cı ilin sonunadək istifadəyə verməyi planlaşdırır.",
   "url": "https://trend.az/azerbaijan/4242605.html"
  },
  {
   "when": "2027-ci il fevralın 9-da",
   "d": "2027-02-09",
   "co": "American Express",
   "title": "Kanadada Marriott Bonvoy Bright kartı təqdim olunacaq",
   "what": "İllik haqqı olmayan yeni kart 2027-ci il fevralın 9-dan istifadəyə veriləcək.",
   "url": "https://www.cantechletter.com/newswires/american-express-and-marriott-bonvoy-expand-canadian-card-portfolio-with-new-no-annual-fee-card-and-enhanced-benefits/"
  },
  {
   "when": "2027-ci ilin fevralı",
   "d": "2027-02-28",
   "co": "NAB",
   "title": "NAB və Square satıcılara köçürmə vaxtını seçməyə imkan verəcək",
   "what": "Flexible transfer funksiyası Avstraliyada 2027-ci ilin fevralında açılacaq.",
   "url": "https://www.nab.com.au/news/nab-updates/nab-and-square-team-up-to-make-business-simpler"
  },
  {
   "when": "2027-ci il",
   "co": "Adyen",
   "title": "Visa Payment Passkey xidməti qlobal miqyasda təqdim olunacaq",
   "what": "Adyen xidməti əvvəlcə Böyük Britaniyada işə salıb, qlobal yayımı 2027-ci il üçün planlaşdırır.",
   "url": "https://www.adyen.com/de_DE/presse-und-medien/adyen-visa-payment-passkey"
  },
  {
   "when": "2027-ci ilin əvvəli",
   "co": "Frasers Group və Visa",
   "title": "Frasers Plus virtual Visa kartının ilk mərhələsi başlayacaq",
   "what": "Kartın ilk mərhələsinin 2027-ci ilin əvvəlində başlaması gözlənilir.",
   "url": "https://thepaypers.com/payments/news/frasers-group-and-visa-launch-frasers-plus-virtual-visa-card"
  },
  {
   "when": "2026-cı il dekabrın 15-dək",
   "d": "2026-12-15",
   "co": "Pine Labs",
   "title": "Pine Labs Hindistanda süni intellekt köməkçiləri mağazasını açacaq",
   "what": "Şirkət ixtisaslaşmış köməkçilər üçün mağazanı Sinqapurda, Hindistanda isə 2026-cı il dekabrın 15-dək açmağı planlaşdırır.",
   "url": "https://thepaypers.com/payments/news/pine-labs-launches-guide-and-marketer-agent-ai-agents-for-smbs"
  },
  {
   "when": "2026-cı ilin sonunadək",
   "d": "2026-12-31",
   "co": "UOB",
   "title": "UOB TMRW tətbiqində Çində QR ilə ödəniş başlayacaq",
   "what": "Bank xidmətin 2026-cı ilin sonunadək istifadəyə veriləcəyini açıqlayıb.",
   "url": "https://thepaypers.com/payments/news/uob-to-add-qr-payments-for-china-travel-in-tmrw-app"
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
  "updated": "2026-12-03",
  "trends": [
   {
    "cat": "E-cüzdan və tətbiq imkanları",
    "title": "Pul kisələri və bank tətbiqləri yeni xidmətlər əlavə edir",
    "text": "Tətbiqlərdə ödənişlə yanaşı gündəlik imkanlar genişlənir. Starling səsli göstərişlə ödəniş hazırlamağa, PayPay ödəniş zamanı bank hesabından yalnız çatışmayan məbləği götürməyə, Venmo isə ortaq xərci çek əsasında bölməyə imkan verib. Google Wallet ABŞ-da iPhone istifadəçiləri üçün əlçatan olub, Klarna isə rezervasiya və alış-verişdə kömək edən şəxsi süni intellekt köməkçisini gözləmə siyahısı ilə təqdim edib.",
    "url": "https://www.starlingbank.com/news/-talk-to-transact-starling-customers-can-use-their-voice-to-send-money"
   },
   {
    "cat": "Mağazada QR kod və telefonla ödəniş",
    "title": "QR kod və telefonla ödəniş ölkə sərhədlərini aşır",
    "text": "Alipay+ ilə bağlı 50-dən çox xarici pul kisəsi və bank tətbiqinin istifadəçiləri Braziliyada Pix QR kodu ilə ödəyə bilir. Çində isə xarici qonaqlar öz rəqəmsal pul kisələri ilə satıcının QR kodunu oxudub ödəniş edə bilirlər. Özbəkistanda Octobank və Xalq Bankın milli kartları Apple Pay-ə əlavə olunur. Sinqapurun UOB bankı da TMRW tətbiqinə Çində QR ilə ödəniş imkanını ilin sonunadək əlavə edəcəyini açıqlayıb.",
    "url": "https://via.tt.se/pressmeddelande/4648422/ant-internationals-alipay-to-connect-over-50-global-e-wallets-with-pix-of-brazil?publisherId=259167"
   },
   {
    "cat": "Kartlar",
    "title": "Kartlar müxtəlif müştəri qrupları üçün yenilənir",
    "text": "Stripe podratçılara stablecoin balansını xərcləməyə imkan verən Deel kartını işə salıb. ABB biznes xərclərinə görə AZAL milləri toplayan kartlar buraxıb. Starling keşbekli biznes kredit kartı elan edib, Crédit Agricole Almaniyada hesaba bağlı Visa debet kartı təklif edir, Frasers Group və Visa isə Böyük Britaniyada bal və hissə-hissə ödənişi birləşdirən virtual kart təqdim edib.",
    "url": "https://stripe.com/newsroom/news/stripe-powers-new-deel-card-that-lets-contractors-spend-their-earnings-in-stablecoins-globally"
   }
  ],
  "ideas": [
   {
    "label": "Birbank · fırıldaqçılıqla mübarizə",
    "text": "Monzo təmassız ödənişlərdə sabit limit əvəzinə risk əsaslı yoxlamaya keçib, Almaniyada banklar isə fırıldaqçılıq məlumatını bölüşmək üçün birgə şirkət yaradır. Birbank üçün oxşar yanaşmanın nəzərdən keçirilməsi faydalı ola bilər.",
    "from": [
     "monzo-contactless-limit",
     "db-commerzbank-dsgv-fraud-jv"
    ]
   },
   {
    "label": "m10 · pul kisəsi və xaricdə ödəniş",
    "text": "DBS və UOB kimi bankların tətbiqləri və Samsung Wallet pul kisəsi xarici QR şəbəkələrinə qoşulur. m10 üçün başqa ölkələrin ödəniş sistemləri ilə qarşılıqlı işləmək gələcək inkişaf istiqaməti ola bilər.",
    "from": [
     "dbs-paylah-china",
     "samsung-visa-qr",
     "uob-tmrw-china-qr"
    ]
   },
   {
    "label": "Ekosistem · Bir tətbiqində gündəlik xidmətlər",
    "text": "ING, Starling və Klarna öz tətbiqlərinə yeni gündəlik imkanlar əlavə edir. Bir Ekosistem üçün də tətbiqdə gündəlik xidmətləri artırmaq müştərilərin tətbiqə daha tez-tez qayıtmasına səbəb ola bilər.",
    "from": [
     "ing-nl-app-15",
     "starling-talk-to-transact",
     "klarna-ai-concierge"
    ]
   }
  ]
 }
};

// The page that opens once, right after installation.
//
// Its whole job is to get one thing done: the icon pinned to the toolbar, because an extension the
// person cannot find is an extension they uninstall. So: one screen, one picture, one button, and
// nothing else — no sign-up, no payment, no feature tour, no video.
//
// Everything is drawn here rather than screenshotted, so the picture stays crisp on any display,
// costs a few kilobytes, and matches the browser the reader is actually looking at.

const STRINGS = {
  en: {
    installed: '{product} has been installed',
    thanks: 'Thank you for choosing it.',
    pinLead: 'Pin it to the toolbar so it is always one click away. Click the puzzle at the top of your browser, then click the little pin next to {product}:',
    step1: 'Extensions',
    step2: 'Pin',
    ready: 'Ready when you are',
  },
  ru: {
    installed: '{product} установлен',
    thanks: 'Спасибо, что выбрали его.',
    pinLead: 'Закрепите значок на панели, чтобы он всегда был под рукой. Нажмите на пазл вверху браузера, затем на булавку рядом с {product}:',
    step1: 'Расширения',
    step2: 'Закрепить',
    ready: 'Можно начинать',
  },
  de: {
    installed: '{product} ist installiert',
    thanks: 'Danke, dass Sie sich dafür entschieden haben.',
    pinLead: 'Heften Sie das Symbol an die Symbolleiste, damit es immer einen Klick entfernt ist. Klicken Sie oben im Browser auf das Puzzleteil und dann auf die kleine Nadel neben {product}:',
    step1: 'Erweiterungen',
    step2: 'Anheften',
    ready: 'Bereit, wenn Sie es sind',
  },
  fr: {
    installed: '{product} est installé',
    thanks: 'Merci de l’avoir choisi.',
    pinLead: 'Épinglez-le à la barre d’outils pour l’avoir toujours à portée de clic. Cliquez sur la pièce de puzzle en haut du navigateur, puis sur la petite épingle à côté de {product} :',
    step1: 'Extensions',
    step2: 'Épingler',
    ready: 'Prêt quand vous l’êtes',
  },
  es: {
    installed: '{product} está instalado',
    thanks: 'Gracias por elegirlo.',
    pinLead: 'Fíjalo en la barra de herramientas para tenerlo siempre a un clic. Haz clic en la pieza de puzle arriba en el navegador y luego en la chincheta junto a {product}:',
    step1: 'Extensiones',
    step2: 'Fijar',
    ready: 'Listo cuando quieras',
  },
  it: {
    installed: '{product} è installato',
    thanks: 'Grazie per averlo scelto.',
    pinLead: 'Fissalo alla barra degli strumenti per averlo sempre a portata di clic. Fai clic sul pezzo di puzzle in alto nel browser, poi sulla puntina accanto a {product}:',
    step1: 'Estensioni',
    step2: 'Fissa',
    ready: 'Pronto quando vuoi',
  },
  // The other 46 store languages, 4 Dec 2026.
  am: {
    installed: "{product} ተጭኗል",
    thanks: "ስለመረጡት እናመሰግናለን።",
    pinLead: "ሁልጊዜ በአንድ ጠቅታ እንዲደርሱበት በመሣሪያ አሞሌው ላይ ይሰኩት። ከአሳሽዎ አናት ላይ ያለውን የእንቆቅልሽ አዶ ጠቅ ያድርጉ፣ ከዚያ ከ{product} ቀጥሎ ያለውን ትንሽ ፒን ጠቅ ያድርጉ፦",
    step1: "ቅጥያዎች",
    step2: "ሰካ",
    ready: "ሲዘጋጁ ዝግጁ ነው",
  },
  ar: {
    installed: "تم تثبيت {product}",
    thanks: "شكرًا لاختيارك له.",
    pinLead: "ثبّته في شريط الأدوات ليبقى دائمًا على بُعد نقرة واحدة. انقر على أيقونة الأحجية أعلى المتصفح، ثم انقر على الدبوس الصغير بجانب {product}:",
    step1: "الإضافات",
    step2: "تثبيت",
    ready: "جاهز متى كنت جاهزًا",
  },
  bg: {
    installed: "{product} е инсталирано",
    thanks: "Благодарим ви, че го избрахте.",
    pinLead: "Фиксирайте го в лентата с инструменти, за да ви е винаги под ръка. Кликнете върху пъзела горе в браузъра, а след това върху карфичката до {product}:",
    step1: "Разширения",
    step2: "Фиксиране",
    ready: "Готово е, когато сте готови",
  },
  bn: {
    installed: "{product} ইনস্টল করা হয়েছে",
    thanks: "এটি বেছে নেওয়ার জন্য ধন্যবাদ।",
    pinLead: "টুলবারে পিন করে রাখুন যাতে সবসময় এক ক্লিকেই পান। ব্রাউজারের উপরে পাজল আইকনে ক্লিক করুন, তারপর {product}-এর পাশে থাকা ছোট পিনটিতে ক্লিক করুন:",
    step1: "এক্সটেনশন",
    step2: "পিন করুন",
    ready: "আপনি প্রস্তুত হলেই শুরু করুন",
  },
  ca: {
    installed: "S'ha instal·lat {product}",
    thanks: "Gràcies per triar-ho.",
    pinLead: "Fixa-ho a la barra d'eines per tenir-ho sempre a un clic. Fes clic al trencaclosques a la part superior del navegador i després a la xinxeta al costat de {product}:",
    step1: "Extensions",
    step2: "Fixa",
    ready: "A punt quan vulguis",
  },
  cs: {
    installed: "{product} je nainstalováno",
    thanks: "Děkujeme, že jste si ho vybrali.",
    pinLead: "Připněte si ho na lištu, ať je vždy na jedno kliknutí. Klikněte na ikonu puzzle nahoře v prohlížeči a pak na špendlík vedle {product}:",
    step1: "Rozšíření",
    step2: "Připnout",
    ready: "Připraveno, kdykoli budete chtít",
  },
  da: {
    installed: "{product} er installeret",
    thanks: "Tak fordi du valgte det.",
    pinLead: "Fastgør det til værktøjslinjen, så det altid er ét klik væk. Klik på puslespilsbrikken øverst i browseren, og klik derefter på den lille nål ud for {product}:",
    step1: "Udvidelser",
    step2: "Fastgør",
    ready: "Klar, når du er",
  },
  el: {
    installed: "Το {product} εγκαταστάθηκε",
    thanks: "Ευχαριστούμε που το επιλέξατε.",
    pinLead: "Καρφιτσώστε το στη γραμμή εργαλείων για να είναι πάντα ένα κλικ μακριά. Κάντε κλικ στο εικονίδιο παζλ στο επάνω μέρος του προγράμματος περιήγησης και μετά στην πινέζα δίπλα στο {product}:",
    step1: "Επεκτάσεις",
    step2: "Καρφίτσωμα",
    ready: "Έτοιμο όποτε είστε κι εσείς",
  },
  es_419: {
    installed: "{product} se instaló correctamente",
    thanks: "Gracias por elegirlo.",
    pinLead: "Fíjalo en la barra de herramientas para tenerlo siempre a un clic. Haz clic en el ícono de rompecabezas arriba en tu navegador y luego en el pequeño pin junto a {product}:",
    step1: "Extensiones",
    step2: "Fijar",
    ready: "Listo cuando tú lo estés",
  },
  et: {
    installed: "{product} on installitud",
    thanks: "Aitäh, et selle valisid.",
    pinLead: "Kinnita see tööriistaribale, et see oleks alati ühe kliki kaugusel. Kliki brauseri ülaosas pusleikoonil ja seejärel väikesel nööpnõelal {product} kõrval:",
    step1: "Laiendused",
    step2: "Kinnita",
    ready: "Valmis, kui sina oled",
  },
  fa: {
    installed: "{product} نصب شد",
    thanks: "ممنون که آن را انتخاب کردید.",
    pinLead: "آن را به نوار ابزار پین کنید تا همیشه با یک کلیک در دسترس باشد. روی آیکون پازل در بالای مرورگر کلیک کنید و سپس روی سنجاق کوچک کنار {product} بزنید:",
    step1: "افزونه‌ها",
    step2: "پین کردن",
    ready: "هر وقت آماده بودید، شروع کنید",
  },
  fi: {
    installed: "{product} on asennettu",
    thanks: "Kiitos, että valitsit sen.",
    pinLead: "Kiinnitä se työkalupalkkiin, niin se on aina yhden klikkauksen päässä. Klikkaa palapelin palaa selaimen yläreunassa ja sitten pientä nastaa kohteen {product} vieressä:",
    step1: "Laajennukset",
    step2: "Kiinnitä",
    ready: "Valmiina, kun sinäkin olet",
  },
  fil: {
    installed: "Na-install na ang {product}",
    thanks: "Salamat sa pagpili nito.",
    pinLead: "I-pin ito sa toolbar para isang click lang palagi. I-click ang puzzle icon sa itaas ng iyong browser, tapos i-click ang maliit na pin sa tabi ng {product}:",
    step1: "Mga Extension",
    step2: "I-pin",
    ready: "Handa na kapag handa ka na",
  },
  gu: {
    installed: "{product} ઇન્સ્ટૉલ થઈ ગયું છે",
    thanks: "તેને પસંદ કરવા બદલ આભાર.",
    pinLead: "તેને ટૂલબાર પર પિન કરો જેથી તે હંમેશા એક ક્લિક દૂર રહે. તમારા બ્રાઉઝરની ટોચ પર પઝલ આઇકન પર ક્લિક કરો, પછી {product} ની બાજુમાં નાની પિન પર ક્લિક કરો:",
    step1: "એક્સ્ટેન્શન",
    step2: "પિન કરો",
    ready: "તમે તૈયાર હોવ ત્યારે તૈયાર",
  },
  he: {
    installed: "{product} הותקן",
    thanks: "תודה שבחרת בו.",
    pinLead: "הצמד אותו לסרגל הכלים כדי שיהיה תמיד במרחק לחיצה. לחץ על סמל הפאזל בראש הדפדפן, ואז על הנעץ הקטן ליד {product}:",
    step1: "תוספים",
    step2: "הצמדה",
    ready: "מוכן מתי שנוח לך",
  },
  hi: {
    installed: "{product} इंस्टॉल हो गया है",
    thanks: "इसे चुनने के लिए धन्यवाद।",
    pinLead: "इसे टूलबार पर पिन करें ताकि यह हमेशा एक क्लिक की दूरी पर रहे। अपने ब्राउज़र के ऊपर पज़ल आइकन पर क्लिक करें, फिर {product} के बगल में छोटे पिन पर क्लिक करें:",
    step1: "एक्सटेंशन",
    step2: "पिन करें",
    ready: "आप जब चाहें शुरू करें",
  },
  hr: {
    installed: "{product} je instalirano",
    thanks: "Hvala što ste ga odabrali.",
    pinLead: "Prikvačite ga na alatnu traku da vam uvijek bude na jedan klik. Kliknite ikonu slagalice na vrhu preglednika, a zatim malu pribadaču pokraj {product}:",
    step1: "Proširenja",
    step2: "Prikvači",
    ready: "Spremno kad i vi",
  },
  hu: {
    installed: "A(z) {product} telepítve lett",
    thanks: "Köszönjük, hogy ezt választottad.",
    pinLead: "Rögzítsd az eszköztárra, hogy mindig egy kattintásra legyen. Kattints a böngésző tetején lévő puzzle ikonra, majd a kis rajzszögre a(z) {product} mellett:",
    step1: "Bővítmények",
    step2: "Rögzítés",
    ready: "Készen áll, amint te is",
  },
  id: {
    installed: "{product} telah terpasang",
    thanks: "Terima kasih telah memilihnya.",
    pinLead: "Sematkan ke bilah alat agar selalu mudah dijangkau dengan satu klik. Klik ikon puzzle di bagian atas browser Anda, lalu klik ikon pin kecil di sebelah {product}:",
    step1: "Ekstensi",
    step2: "Sematkan",
    ready: "Siap kapan saja Anda siap",
  },
  ja: {
    installed: "{product} がインストールされました",
    thanks: "お選びいただきありがとうございます。",
    pinLead: "ツールバーに固定すると、いつでもワンクリックで使えます。ブラウザ上部のパズルアイコンをクリックし、{product} の横にある小さなピンをクリックしてください：",
    step1: "拡張機能",
    step2: "固定",
    ready: "いつでも始められます",
  },
  kn: {
    installed: "{product} ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿದೆ",
    thanks: "ಇದನ್ನು ಆಯ್ಕೆ ಮಾಡಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು.",
    pinLead: "ಯಾವಾಗಲೂ ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಸಿಗಲು ಇದನ್ನು ಟೂಲ್‌ಬಾರ್‌ಗೆ ಪಿನ್ ಮಾಡಿ. ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ ಪಜಲ್ ಐಕಾನ್ ಕ್ಲಿಕ್ ಮಾಡಿ, ನಂತರ {product} ಪಕ್ಕದಲ್ಲಿರುವ ಚಿಕ್ಕ ಪಿನ್ ಕ್ಲಿಕ್ ಮಾಡಿ:",
    step1: "ವಿಸ್ತರಣೆಗಳು",
    step2: "ಪಿನ್ ಮಾಡಿ",
    ready: "ನೀವು ಸಿದ್ಧರಾದಾಗ ಶುರು ಮಾಡಿ",
  },
  ko: {
    installed: "{product}이(가) 설치되었습니다",
    thanks: "선택해 주셔서 감사합니다.",
    pinLead: "툴바에 고정해 두면 언제든 한 번의 클릭으로 바로 사용할 수 있습니다. 브라우저 상단의 퍼즐 아이콘을 클릭한 다음 {product} 옆의 작은 핀을 클릭하세요:",
    step1: "확장 프로그램",
    step2: "고정",
    ready: "언제든 시작할 수 있습니다",
  },
  lt: {
    installed: "{product} įdiegtas",
    thanks: "Ačiū, kad pasirinkote.",
    pinLead: "Prisekite jį prie įrankių juostos, kad visada būtų pasiekiamas vienu spustelėjimu. Spustelėkite dėlionės piktogramą naršyklės viršuje, tada – mažą smeigtuką šalia {product}:",
    step1: "Plėtiniai",
    step2: "Prisegti",
    ready: "Paruošta, kai būsite pasiruošę",
  },
  lv: {
    installed: "{product} ir instalēts",
    thanks: "Paldies, ka izvēlējāties to.",
    pinLead: "Piespraudiet to rīkjoslā, lai tas vienmēr būtu viena klikšķa attālumā. Noklikšķiniet uz puzles ikonas pārlūkprogrammas augšdaļā un pēc tam uz mazās piespraudes blakus {product}:",
    step1: "Paplašinājumi",
    step2: "Piespraust",
    ready: "Gatavs, kad esat gatavs",
  },
  ml: {
    installed: "{product} ഇൻസ്റ്റാൾ ചെയ്തു",
    thanks: "ഇത് തിരഞ്ഞെടുത്തതിന് നന്ദി.",
    pinLead: "എപ്പോഴും ഒറ്റ ക്ലിക്കിൽ ലഭിക്കാൻ ഇത് ടൂൾബാറിൽ പിൻ ചെയ്യുക. ബ്രൗസറിന്റെ മുകളിലുള്ള പസിൽ ഐക്കണിൽ ക്ലിക്ക് ചെയ്യുക, തുടർന്ന് {product}-ന് അടുത്തുള്ള ചെറിയ പിന്നിൽ ക്ലിക്ക് ചെയ്യുക:",
    step1: "വിപുലീകരണങ്ങൾ",
    step2: "പിൻ ചെയ്യുക",
    ready: "നിങ്ങൾ തയ്യാറാകുമ്പോൾ തുടങ്ങാം",
  },
  mr: {
    installed: "{product} इन्स्टॉल झाले आहे",
    thanks: "हे निवडल्याबद्दल धन्यवाद.",
    pinLead: "हे नेहमी एका क्लिकवर मिळण्यासाठी टूलबारवर पिन करा. तुमच्या ब्राउझरच्या वरच्या बाजूला असलेल्या पझल आयकॉनवर क्लिक करा, नंतर {product} शेजारील लहान पिनवर क्लिक करा:",
    step1: "एक्स्टेंशन",
    step2: "पिन करा",
    ready: "तुम्ही तयार असाल तेव्हा सुरू करा",
  },
  ms: {
    installed: "{product} telah dipasang",
    thanks: "Terima kasih kerana memilihnya.",
    pinLead: "Sematkan pada bar alat supaya sentiasa mudah dicapai dengan satu klik. Klik ikon teka-teki di bahagian atas penyemak imbas anda, kemudian klik pin kecil di sebelah {product}:",
    step1: "Sambungan",
    step2: "Sematkan",
    ready: "Sedia bila-bila masa anda bersedia",
  },
  nl: {
    installed: "{product} is geïnstalleerd",
    thanks: "Bedankt voor je keuze.",
    pinLead: "Zet hem vast op de werkbalk zodat hij altijd één klik verwijderd is. Klik op het puzzelstukje boven in je browser en daarna op de kleine speld naast {product}:",
    step1: "Extensies",
    step2: "Vastzetten",
    ready: "Klaar wanneer jij dat bent",
  },
  no: {
    installed: "{product} er installert",
    thanks: "Takk for at du valgte det.",
    pinLead: "Fest det til verktøylinjen så det alltid er ett klikk unna. Klikk på puslespillikonet øverst i nettleseren, og klikk deretter på den lille nålen ved siden av {product}:",
    step1: "Utvidelser",
    step2: "Fest",
    ready: "Klar når du er",
  },
  pl: {
    installed: "Zainstalowano {product}",
    thanks: "Dziękujemy za wybór.",
    pinLead: "Przypnij je do paska narzędzi, aby zawsze było pod ręką. Kliknij ikonę puzzla u góry przeglądarki, a następnie małą pinezkę obok {product}:",
    step1: "Rozszerzenia",
    step2: "Przypnij",
    ready: "Gotowe, kiedy zechcesz",
  },
  pt_BR: {
    installed: "{product} foi instalado",
    thanks: "Obrigado por escolhê-lo.",
    pinLead: "Fixe na barra de ferramentas para ficar sempre a um clique. Clique no ícone de quebra-cabeça no topo do navegador e depois no alfinete ao lado de {product}:",
    step1: "Extensões",
    step2: "Fixar",
    ready: "Pronto quando você estiver",
  },
  pt_PT: {
    installed: "{product} foi instalado",
    thanks: "Obrigado por o escolher.",
    pinLead: "Fixe na barra de ferramentas para estar sempre a um clique. Clique no ícone de puzzle no topo do navegador e depois no alfinete ao lado de {product}:",
    step1: "Extensões",
    step2: "Fixar",
    ready: "Pronto quando quiser",
  },
  ro: {
    installed: "{product} a fost instalat",
    thanks: "Mulțumim că l-ai ales.",
    pinLead: "Fixează-l în bara de instrumente ca să fie mereu la un clic distanță. Dă clic pe pictograma de puzzle din partea de sus a browserului, apoi pe micul ac de lângă {product}:",
    step1: "Extensii",
    step2: "Fixează",
    ready: "Gata când ești și tu",
  },
  sk: {
    installed: "{product} je nainštalované",
    thanks: "Ďakujeme, že ste si ho vybrali.",
    pinLead: "Pripnite si ho na panel nástrojov, nech je vždy na jedno kliknutie. Kliknite na ikonu puzzle v hornej časti prehliadača a potom na špendlík vedľa {product}:",
    step1: "Rozšírenia",
    step2: "Pripnúť",
    ready: "Pripravené, kedykoľvek budete chcieť",
  },
  sl: {
    installed: "{product} je nameščen",
    thanks: "Hvala, ker ste ga izbrali.",
    pinLead: "Pripnite ga v orodno vrstico, da bo vedno na voljo z enim klikom. Kliknite ikono sestavljanke na vrhu brskalnika, nato pa majhen žebljiček ob {product}:",
    step1: "Razširitve",
    step2: "Pripni",
    ready: "Pripravljeno, ko ste pripravljeni",
  },
  sr: {
    installed: "{product} је инсталиран",
    thanks: "Хвала што сте га изабрали.",
    pinLead: "Закачите га на траку са алаткама да увек буде на један клик. Кликните на икону слагалице на врху прегледача, па на чиоду поред {product}:",
    step1: "Додаци",
    step2: "Закачи",
    ready: "Спремно кад и ви",
  },
  sv: {
    installed: "{product} har installerats",
    thanks: "Tack för att du valde det.",
    pinLead: "Fäst det i verktygsfältet så att det alltid är ett klick bort. Klicka på pusselbiten längst upp i webbläsaren och sedan på den lilla nålen bredvid {product}:",
    step1: "Tillägg",
    step2: "Fäst",
    ready: "Redo när du är",
  },
  sw: {
    installed: "{product} imesakinishwa",
    thanks: "Asante kwa kuichagua.",
    pinLead: "Ibandike kwenye upau wa zana ili iwe karibu kwa kubofya mara moja. Bofya aikoni ya fumbo juu ya kivinjari chako, kisha bofya pini ndogo karibu na {product}:",
    step1: "Viendelezi",
    step2: "Bandika",
    ready: "Tayari ukiwa tayari",
  },
  ta: {
    installed: "{product} நிறுவப்பட்டது",
    thanks: "இதைத் தேர்ந்தெடுத்தமைக்கு நன்றி.",
    pinLead: "எப்போதும் ஒரே கிளிக்கில் அணுக இதை கருவிப்பட்டியில் பின் செய்யவும். உங்கள் உலாவியின் மேலே உள்ள புதிர் ஐகானைக் கிளிக் செய்து, {product} அருகிலுள்ள சிறிய பின்னைக் கிளிக் செய்யவும்:",
    step1: "நீட்டிப்புகள்",
    step2: "பின் செய்",
    ready: "நீங்கள் தயாரானதும் தொடங்கலாம்",
  },
  te: {
    installed: "{product} ఇన్‌స్టాల్ చేయబడింది",
    thanks: "దీన్ని ఎంచుకున్నందుకు ధన్యవాదాలు.",
    pinLead: "ఎప్పుడూ ఒకే క్లిక్ దూరంలో ఉండేలా దీన్ని టూల్‌బార్‌కు పిన్ చేయండి. మీ బ్రౌజర్ పైభాగంలో ఉన్న పజిల్ ఐకాన్‌పై క్లిక్ చేసి, ఆపై {product} పక్కన ఉన్న చిన్న పిన్‌పై క్లిక్ చేయండి:",
    step1: "పొడిగింపులు",
    step2: "పిన్ చేయండి",
    ready: "మీరు సిద్ధంగా ఉన్నప్పుడు మొదలుపెట్టండి",
  },
  th: {
    installed: "ติดตั้ง {product} แล้ว",
    thanks: "ขอบคุณที่เลือกใช้งาน",
    pinLead: "ปักหมุดไว้ที่แถบเครื่องมือเพื่อให้เปิดใช้งานได้ในคลิกเดียว คลิกไอคอนจิ๊กซอว์ที่ด้านบนของเบราว์เซอร์ แล้วคลิกหมุดเล็ก ๆ ข้าง {product}:",
    step1: "ส่วนขยาย",
    step2: "ปักหมุด",
    ready: "พร้อมใช้งานเมื่อคุณพร้อม",
  },
  tr: {
    installed: "{product} yüklendi",
    thanks: "Bunu seçtiğiniz için teşekkürler.",
    pinLead: "Her zaman tek tık uzağınızda olması için araç çubuğuna sabitleyin. Tarayıcınızın üst kısmındaki yapboz simgesine, ardından {product} yanındaki küçük iğneye tıklayın:",
    step1: "Uzantılar",
    step2: "Sabitle",
    ready: "Hazır olduğunuzda başlayın",
  },
  uk: {
    installed: "{product} встановлено",
    thanks: "Дякуємо, що обрали його.",
    pinLead: "Закріпіть його на панелі інструментів, щоб воно завжди було під рукою. Натисніть значок пазла вгорі браузера, а потім маленьку шпильку поруч із {product}:",
    step1: "Розширення",
    step2: "Закріпити",
    ready: "Готово, коли будете готові",
  },
  vi: {
    installed: "Đã cài đặt {product}",
    thanks: "Cảm ơn bạn đã lựa chọn.",
    pinLead: "Ghim vào thanh công cụ để luôn mở được chỉ bằng một cú nhấp. Nhấp vào biểu tượng mảnh ghép ở đầu trình duyệt, rồi nhấp vào chiếc ghim nhỏ bên cạnh {product}:",
    step1: "Tiện ích",
    step2: "Ghim",
    ready: "Sẵn sàng bất cứ khi nào bạn cần",
  },
  zh_CN: {
    installed: "{product} 已安装",
    thanks: "感谢你的选择。",
    pinLead: "将它固定到工具栏，随时一键打开。点击浏览器顶部的拼图图标，再点击 {product} 旁边的小图钉：",
    step1: "扩展程序",
    step2: "固定",
    ready: "随时可以开始",
  },
  zh_TW: {
    installed: "已安裝 {product}",
    thanks: "感謝你的選擇。",
    pinLead: "將它釘選到工具列，隨時一鍵開啟。點擊瀏覽器上方的拼圖圖示，再點擊 {product} 旁邊的小圖釘：",
    step1: "擴充功能",
    step2: "釘選",
    ready: "隨時都能開始",
  },
};

/**
 * The dictionary entry for a browser language. Chrome says "pt-BR" and "zh-TW"; the store's
 * folders, and these dictionaries, say "pt_BR" and "zh_TW". The full form is tried first, then
 * the language alone ("de-AT" is served German).
 */
export function matchLang(codes, wanted) {
  const w = String(wanted || '').toLowerCase().replace('_', '-');
  const norm = (c) => c.toLowerCase().replace('_', '-');
  return codes.find((c) => norm(c) === w) ?? codes.find((c) => w.startsWith(`${norm(c)}-`))
    ?? codes.find((c) => norm(c).split('-')[0] === w.split('-')[0]) ?? 'en';
}

const isRu = (lang) => String(lang || '').toLowerCase().startsWith('ru');

function detectLang() {
  try {
    // `?lang=ru` in the address overrides Chrome's language, as in the tools themselves.
    const asked = new URLSearchParams(globalThis.location?.search || '').get('lang');
    if (asked && /^[a-z]{2,3}(_[A-Za-z0-9]{2,3})?$/.test(asked)) return asked;
    return globalThis.chrome?.i18n?.getUILanguage?.() || navigator.language || 'en';
  } catch {
    return 'en';
  }
}

/**
 * A drawing of the browser's own toolbar with the extensions menu open: full context, shrunk well
 * below life size, framed, with the two things to click ringed and numbered. The pin itself is
 * drawn larger than it really is — at true scale nobody finds it.
 */
function instructionSvg({ product, iconUrl, accent, labels }) {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const name = esc(product.length > 22 ? `${product.slice(0, 21)}…` : product);
  return `
<svg viewBox="0 0 436 158" width="436" height="158" role="img"
     aria-label="${esc(labels.pinAria)}" class="welcome-svg">
  <defs>
    <clipPath id="w-clip"><rect x="8" y="8" width="420" height="112" rx="9"/></clipPath>
  </defs>

  <!-- browser window -->
  <rect x="8" y="8" width="420" height="112" rx="9" class="w-window"/>
  <g clip-path="url(#w-clip)">
    <rect x="8" y="8" width="420" height="26" class="w-chrome"/>
    <rect x="18" y="14" width="96" height="14" rx="4" class="w-tab"/>
    <circle cx="26" cy="21" r="3" class="w-dot"/>
    <rect x="34" y="17" width="70" height="7" rx="3.5" class="w-tabtext"/>
    <rect x="18" y="42" width="330" height="16" rx="8" class="w-omni"/>
    <rect x="28" y="47" width="150" height="6" rx="3" class="w-tabtext"/>
    <rect x="8" y="66" width="420" height="54" class="w-page"/>
  </g>

  <!-- puzzle button, step 1 -->
  <g transform="translate(360 42)">
    <rect x="-4" y="-4" width="24" height="24" rx="7" class="w-target"/>
    <!-- Chrome's own "Extensions" puzzle piece (Material Icons "extension", Apache 2.0), 16 px -->
    <path transform="scale(0.6667)" d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z"
          class="w-puzzle"/>
  </g>
  <g class="w-badge" transform="translate(348 34)">
    <circle r="9" cx="0" cy="0"/>
    <text x="0" y="3.6">1</text>
  </g>

  <!-- extensions menu -->
  <g transform="translate(232 62)">
    <rect x="0" y="0" width="188" height="58" rx="10" class="w-menu"/>
    <text x="14" y="18" class="w-menu-title">${esc(labels.step1)}</text>
    <image href="${esc(iconUrl)}" x="14" y="26" width="18" height="18"/>
    <text x="40" y="39" class="w-menu-item">${name}</text>
    <!-- the pin, drawn about twice life size -->
    <g transform="translate(152 26)">
      <rect x="-5" y="-5" width="28" height="28" rx="8" class="w-target"/>
      <path d="M12.6 1.8 16.2 5.4a1.2 1.2 0 0 1-.5 2l-2.4.8-3 3 .5 3.4a1.2 1.2 0 0 1-2 1.1L6 12.9l-3.3 3.3a.9.9 0 1 1-1.3-1.3L4.7 11.6 1.9 8.8a1.2 1.2 0 0 1 1-2l3.4.4 3-3 .8-2.4a1.2 1.2 0 0 1 2-.5Z"
            class="w-pin" fill="${accent}"/>
    </g>
  </g>
  <g class="w-badge" transform="translate(374 80)">
    <circle r="9" cx="0" cy="0"/>
    <text x="0" y="3.6">2</text>
  </g>
</svg>`;
}

/**
 * @param {object} p
 * @param {string} p.product      shown in the headline
 * @param {string} p.iconUrl      the extension's own 128px icon
 * @param {string} p.accent       one colour, used for the pin and the button
 * @param {{url: string, label: {en: string, ru: string}}} p.cta  the first real action
 * @param {object} [p.strings]    optional overrides, same shape as STRINGS
 * @param {Document} [p.doc]
 */
export function renderWelcome({ product, iconUrl, accent, cta, strings = {}, doc = document } = {}) {
  const wanted = String(detectLang()).toLowerCase();
  const lang = matchLang(Object.keys(STRINGS), wanted);
  const s = { ...STRINGS[lang], ...(strings[lang] || {}) };
  const fill = (str) => String(str).replaceAll('{product}', product);

  doc.documentElement.lang = lang.replace('_', '-');
  doc.documentElement.dir = ['ar', 'he', 'fa'].includes(lang) ? 'rtl' : 'ltr';
  doc.title = fill(s.installed);

  const root = doc.getElementById('welcome') || doc.body;
  root.style.setProperty('--welcome-accent', accent);
  root.innerHTML = `
    <main class="welcome">
      <!-- No big icon over the heading: the course (lesson 180) asks for nothing above the pin
           instruction that pushes it down; the icon is in the picture, next to its pin. -->
      <h1>${fill(s.installed)}</h1>
      <p class="welcome-thanks">${s.thanks}</p>
      <p class="welcome-lead">${fill(s.pinLead)}</p>
      <figure class="welcome-figure">
        ${instructionSvg({
          product,
          iconUrl,
          accent,
          labels: { step1: s.step1, step2: s.step2, pinAria: fill(s.pinLead) },
        })}
      </figure>
      ${cta.url
        ? `<a class="welcome-cta" href="${ctaHref(cta.url)}">${cta.label[lang] || cta.label.en}</a>`
        : `<button type="button" class="welcome-cta">${cta.label[lang] || cta.label.en}</button>`}
      <p class="welcome-ready">${s.ready}</p>
    </main>`;

  // A product that lives in the toolbar popup has no page to open, and an anchor with an empty
  // href just reloads this one — which is what the only button on the screen used to do. Without
  // a destination the button closes the tab instead, leaving the person looking at the pin they
  // have just placed.
  if (!cta.url) {
    root.querySelector('.welcome-cta')?.addEventListener('click', closeThisTab);
  }

  recordInstall(product).catch(() => {});
  return root;
}

/**
 * A link to our own next page (the sample article) carries on the language and the extension's id
 * from this page's address, so the sample speaks the same language and can ask the extension
 * whether its icon is pinned. Links elsewhere are left as they are.
 */
function ctaHref(url) {
  if (/^[a-z]+:/i.test(url)) return url;
  try {
    const here = new URLSearchParams(globalThis.location?.search || '');
    const pass = new URLSearchParams();
    for (const k of ['lang', 'ext']) if (here.get(k)) pass.set(k, here.get(k));
    const q = pass.toString();
    return q ? `${url}${url.includes('?') ? '&' : '?'}${q}` : url;
  } catch { return url; }
}

/** Closes the welcome tab. Extension pages may do this; a plain window.close() often may not. */
async function closeThisTab() {
  try {
    const tab = await globalThis.chrome?.tabs?.getCurrent?.();
    if (tab?.id != null) { await globalThis.chrome.tabs.remove(tab.id); return; }
  } catch { /* fall through */ }
  try { globalThis.close(); } catch { /* nothing else to try */ }
}

/**
 * Notes the install locally: version and date, nothing else, and it never leaves the machine.
 *
 * The launch method wants installs counted by unique visits to a hosted copy of this page, because
 * the store's own numbers lag by days. That needs a domain, so it is not wired up: put the
 * analytics snippet on the hosted copy when there is one, and point the background script at it.
 */
async function recordInstall(product) {
  const entry = {
    product,
    at: new Date().toISOString(),
    version: globalThis.chrome?.runtime?.getManifest?.()?.version ?? null,
  };
  try {
    if (globalThis.chrome?.storage?.local) {
      await chrome.storage.local.set({ 'welcome:install': entry });
    } else {
      localStorage.setItem('welcome:install', JSON.stringify(entry));
    }
  } catch { /* storage off: the page still works, we simply do not remember */ }
  return entry;
}

export const _internals = { instructionSvg, STRINGS, detectLang, ctaHref };

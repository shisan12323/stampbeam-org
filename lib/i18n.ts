export const SUPPORTED_LOCALES = [
  "en",
  "de",
  "fr",
  "es",
  "pl",
  "nl",
  "it",
  "sv",
  "nb",
  "da",
  "fi",
  "ja",
  "pt",
] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const NON_EN_LOCALES = [
  "de",
  "fr",
  "es",
  "pl",
  "nl",
  "it",
  "sv",
  "nb",
  "da",
  "fi",
  "ja",
  "pt",
] as const;

export interface LocaleDictionary {
  code: Locale;
  label: string;
  nativeName: string;
  htmlLang: string;
  ogImage: string;
  metaTitle: string;
  metaDescription: string;
  navStudio: string;
  navTemplates: string;
  navPricing: string;
  navLibrary: string;
  navSignIn: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaStart: string;
  ctaTemplates: string;
  sectionTemplatesTitle: string;
  sectionTemplatesSub: string;
  sectionFeaturesTitle: string;
  features: { title: string; body: string }[];
  sectionHowTitle: string;
  steps: { title: string; body: string }[];
  sectionFaqTitle: string;
  faqs: { q: string; a: string }[];
  footerTagline: string;
}

export const LOCALE_DICT: Record<Locale, LocaleDictionary> = {
  en: {
    code: "en",
    label: "EN",
    nativeName: "English",
    htmlLang: "en",
    ogImage: "/og/home.png",
    metaTitle: "StampBeam — Online Stamp & Digital Seal Maker (PNG, SVG, PDF)",
    metaDescription:
      "Design authentic company seals, Japanese Hanko & Kakuin, German Firmenstempel, French SIRET stamps, and distressed rubber stamps locally in your browser. Export 300/600 DPI transparent PNG, Vector SVG, and Print PDF.",
    navStudio: "Studio",
    navTemplates: "Templates",
    navPricing: "Pricing",
    navLibrary: "Library",
    navSignIn: "Sign In",
    heroBadge: "Browser-Local Vector & Ink Engine",
    heroTitle: "Craft Crisp Company Seals, Hanko & Rubber Stamps in Seconds",
    heroSubtitle:
      "Design circular corporate seals, Japanese Hanko & Kakuin, European tax-ID stamps, and custom logo marks directly in your browser. Export 300/600 DPI transparent PNG, Vector SVG, or print-ready PDF.",
    ctaStart: "Open Stamp Studio",
    ctaTemplates: "Browse 28 Templates",
    sectionTemplatesTitle: "28 Ready-to-Customize Stamp Templates",
    sectionTemplatesSub:
      "Pick a legal, corporate, Asian seal, office workflow, or retail template pre-loaded with authentic proportions and typography.",
    sectionFeaturesTitle: "Built for Authentic Ink Realism & Print Precision",
    features: [
      {
        title: "True Curved & Elliptical Typography",
        body: "Circular seals, ovals, vertical Japanese Hanko, 3-column Kakuin grids, and European tax-ID blocks render with crisp optical balance.",
      },
      {
        title: "Deterministic Distressed Ink Texture",
        body: "Dial in subtle washi-paper fiber speckles or bold hand-pressed vintage grain while preserving a 100% transparent alpha channel.",
      },
      {
        title: "300/600 DPI PNG, Vector SVG & PDF",
        body: "Download an instant transparent PNG for daily signing, or export mathematical SVG curves and print-ready PDF sheets for laser engraving.",
      },
      {
        title: "Private Local Rendering + Cloud Archive",
        body: "Every stroke renders on your device with HTML5 Canvas. Save editable presets to your StampBeam cloud library whenever you need team reuse.",
      },
    ],
    sectionHowTitle: "From Blank Canvas to Signed Document in Three Steps",
    steps: [
      {
        title: "1. Choose Shape & Preset",
        body: "Start with a circular seal, oval, rectangular dater, Japanese Hanko/Kakuin, or European tax-ID corporate layout.",
      },
      {
        title: "2. Customize Text, Ink & Grain",
        body: "Edit curved lines, upload a center emblem, choose cinnabar red or cobalt ink, and dial in hand-pressed texture.",
      },
      {
        title: "3. Export Transparent PNG, SVG or PDF",
        body: "Download immediately for PDF contracts, Google Docs, or send the crisp vector file straight to a stamp engraver.",
      },
    ],
    sectionFaqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "Are exported stamps truly transparent?",
        a: "Yes. Both free 150 DPI PNGs and 300/600 DPI Pro PNGs include a clean alpha channel so there is never a white rectangle over your contracts.",
      },
      {
        q: "Do credits expire?",
        a: "No. StampBeam uses simple one-time credit packs with zero recurring subscriptions, and your credits remain valid indefinitely.",
      },
      {
        q: "Can I create Japanese Hanko and German USt-IdNr stamps here?",
        a: "Yes. Dedicated shape engines handle vertical/horizontal Hanko, 3-column Kakuin, German Firmenstempel, French SIRET, Spanish CIF, and Brazilian CNPJ layouts.",
      },
      {
        q: "Is my company data uploaded while I edit?",
        a: "No. All canvas and SVG rendering runs locally inside your browser. Data is stored only when you choose Save to Cloud.",
      },
    ],
    footerTagline: "Editorial-grade digital seals, Hanko & vector rubber stamps crafted in your browser.",
  },
  de: {
    code: "de",
    label: "DE",
    nativeName: "Deutsch",
    htmlLang: "de",
    ogImage: "/og/locale-de.png",
    metaTitle: "StampBeam — Firmenstempel & Rundstempel online erstellen (PNG, SVG, PDF)",
    metaDescription:
      "Erstellen Sie digitale Firmenstempel mit USt-IdNr., Rundstempel, Datumsstempel und transparente PNG/SVG-Stempel direkt im Browser in 300/600 DPI.",
    navStudio: "Studio",
    navTemplates: "Vorlagen",
    navPricing: "Preise",
    navLibrary: "Archiv",
    navSignIn: "Anmelden",
    heroBadge: "Lokale Vektor- & Stempel-Engine im Browser",
    heroTitle: "Firmenstempel, Rundstempel & USt-IdNr.-Stempel in Sekunden erstellen",
    heroSubtitle:
      "Gestalten Sie deutsche Firmenstempel, runde Gesellschaftssiegel, Datumsstempel und Logo-Stempel lokal im Browser. Export als transparentes PNG (300/600 DPI), Vektor-SVG oder Druck-PDF.",
    ctaStart: "Stempel-Studio öffnen",
    ctaTemplates: "28 Vorlagen entdecken",
    sectionTemplatesTitle: "28 professionelle Stempel-Vorlagen",
    sectionTemplatesSub:
      "Wählen Sie fertige Vorlagen für GmbH-Firmenstempel, Rundsiegel, Buchhaltung, Notariat und japanische Hanko-Siegel.",
    sectionFeaturesTitle: "Präzise Typografie & realistische Stempelfarbe",
    features: [
      {
        title: "Strukturierte Firmenstempel mit USt-IdNr.",
        body: "Saubere Zeilen für GmbH/UG, Anschrift, Handelsregister HRB und Umsatzsteuer-ID mit optionalem Firmenlogo.",
      },
      {
        title: "Realistische Stempelkissen-Textur",
        body: "Steuern Sie die körnige Stempeltextur stufenlos bei 100 % transparentem Hintergrund für PDF-Rechnungen.",
      },
      {
        title: "300/600 DPI PNG, Vektor-SVG & PDF",
        body: "Sofortiger PNG-Download für digitale Unterschriften sowie gestochen scharfe SVG-Vektoren für Trodat- und Colop-Gravuren.",
      },
      {
        title: "Datenschutzfreundlich im Browser",
        body: "Alle Entwürfe werden lokal auf Ihrem Gerät gerendert — ideal für vertrauliche Firmendaten.",
      },
    ],
    sectionHowTitle: "In drei Schritten zum fertigen digitalen Stempel",
    steps: [
      {
        title: "1. Form & Vorlage wählen",
        body: "Starten Sie mit Firmenstempel, Rundstempel, Ovalstempel oder Datumsstempel.",
      },
      {
        title: "2. Text, Farbe & Textur anpassen",
        body: "Tragen Sie Firmenname, USt-IdNr. und Stempelfarbe (Kobaltblau, Zinnoberrot, Schwarz) ein.",
      },
      {
        title: "3. PNG, SVG oder PDF exportieren",
        body: "Laden Sie Ihren transparenten Stempel sofort herunter oder speichern Sie ihn in Ihrer Bibliothek.",
      },
    ],
    sectionFaqTitle: "Häufige Fragen zum Stempel-Generator",
    faqs: [
      {
        q: "Hat der exportierte Firmenstempel einen transparenten Hintergrund?",
        a: "Ja, alle PNG-Exporte besitzen einen echten Alpha-Kanal und liegen ohne weißen Rahmen über PDF-Rechnungen.",
      },
      {
        q: "Eignet sich der SVG-Export für physische Stempelhersteller?",
        a: "Ja, die mathematischen SVG-Pfade und 600-DPI-PDFs sind direkt für Lasergravur und Stempelplatten geeignet.",
      },
    ],
    footerTagline: "Digitale Firmenstempel, Rundsiegel und Vektor-Stempel direkt aus dem Browser.",
  },
  fr: {
    code: "fr",
    label: "FR",
    nativeName: "Français",
    htmlLang: "fr",
    ogImage: "/og/locale-fr.png",
    metaTitle: "StampBeam — Créer un Tampon Entreprise & Cachet SIRET en ligne (PNG, SVG)",
    metaDescription:
      "Créez un tampon d'entreprise avec SIRET/RCS, un cachet rond ou un tampon dateur transparent en 300/600 DPI, SVG vectoriel et PDF prêt à imprimer.",
    navStudio: "Studio",
    navTemplates: "Modèles",
    navPricing: "Tarifs",
    navLibrary: "Archives",
    navSignIn: "Connexion",
    heroBadge: "Moteur Vectoriel & Encre 100 % Navigateur",
    heroTitle: "Créez votre Tampon Entreprise, SIRET & Cachet Officiel en quelques secondes",
    heroSubtitle:
      "Concevez des tampons commerciaux SAS/SARL avec SIRET et RCS, des cachets ronds et des tampons dateurs en local. Export PNG transparent 300/600 DPI, SVG vectoriel et PDF.",
    ctaStart: "Ouvrir le Studio",
    ctaTemplates: "Voir les 28 Modèles",
    sectionTemplatesTitle: "28 modèles de tampons prêts à personnaliser",
    sectionTemplatesSub:
      "Tampons commerciaux français, cachets ronds, tampons PAYÉ/APPROUVÉ, sceaux Hanko et tampons avec logo.",
    sectionFeaturesTitle: "Rendu d'encre réaliste et précision vectorielle",
    features: [
      {
        title: "Mise en page SIRET, RCS & TVA",
        body: "Alignez raison sociale, adresse, capital, numéro SIRET et TVA intracommunautaire en un bloc lisible.",
      },
      {
        title: "Texture d'encre vintage réglable",
        body: "Ajoutez un léger grain d'encreur authentique tout en conservant une transparence parfaite sur vos factures PDF.",
      },
      {
        title: "Exports PNG 600 DPI, SVG & PDF",
        body: "Téléchargez un PNG transparent immédiat ou un fichier SVG vectoriel pour la fabrication d'un tampon physique.",
      },
      {
        title: "Rendu local confidentiel",
        body: "Vos informations juridiques restent sur votre appareil pendant toute la conception.",
      },
    ],
    sectionHowTitle: "Votre cachet d'entreprise prêt en trois étapes",
    steps: [
      {
        title: "1. Choisissez la forme",
        body: "Tampon entreprise SIRET, cachet rond, ovale, rectangulaire ou sceau japonais.",
      },
      {
        title: "2. Personnalisez le texte et l'encre",
        body: "Saisissez vos mentions légales, ajoutez un logo et réglez la teinte d'encre.",
      },
      {
        title: "3. Exportez en PNG, SVG ou PDF",
        body: "Insérez votre tampon transparent sur vos devis et factures ou archivez-le dans le cloud.",
      },
    ],
    sectionFaqTitle: "Questions fréquentes",
    faqs: [
      {
        q: "Le tampon PNG est-il vraiment sans fond blanc ?",
        a: "Oui, le fond est 100 % transparent afin de se superposer proprement sur tous vos documents PDF et Word.",
      },
      {
        q: "Puis-je utiliser le fichier SVG chez un graveur de tampons ?",
        a: "Oui, le SVG généré contient des tracés vectoriels nets adaptés à la gravure laser.",
      },
    ],
    footerTagline: "Tampons d'entreprise, cachets ronds et sceaux vectoriels conçus dans votre navigateur.",
  },
  ja: {
    code: "ja",
    label: "JA",
    nativeName: "日本語",
    htmlLang: "ja",
    ogImage: "/og/locale-ja.png",
    metaTitle: "StampBeam — 電子印鑑・丸印（ハンコ）・角印をブラウザで作成（透過PNG・SVG）",
    metaDescription:
      "縦書き・横書きの丸印（ハンコ）、3列配置の会社角印、欧文社印をブラウザだけで作成。透過PNG（300/600 DPI）・ベクターSVG・印刷PDFを即時出力。",
    navStudio: "作成スタジオ",
    navTemplates: "テンプレート",
    navPricing: "料金",
    navLibrary: "保存一覧",
    navSignIn: "ログイン",
    heroBadge: "ブラウザ完結・透過PNG＆ベクター印鑑エンジン",
    heroTitle: "電子印鑑・丸印（ハンコ）・会社角印を数秒で美しく作成",
    heroSubtitle:
      "朱肉のかすれ表現まで再現した丸印・角印・欧文社印を、サーバーに送信せずブラウザ内で生成。請求書や契約書にそのまま貼れる透過PNG・SVG・PDFを出力できます。",
    ctaStart: "印鑑スタジオを開く",
    ctaTemplates: "28種類のテンプレートを見る",
    sectionTemplatesTitle: "用途別の印鑑・スタンプテンプレート（28種）",
    sectionTemplatesSub:
      "認印・丸印、会社角印（3列縦書き）、承認印、日付印、海外法人向け社印までワンクリックで編集開始。",
    sectionFeaturesTitle: "本物の朱肉に近い質感と印刷レベルの解像度",
    features: [
      {
        title: "丸印（縦書き・横書き）＆3列角印に対応",
        body: "明朝体・ゴシック体で漢字・かな・英字をバランス良く配置。角印は右から左への伝統的な3列縦組みです。",
      },
      {
        title: "自然な朱肉かすれ＆傾き調整",
        body: "かすれスライダーと微細な角度調整で、手押し印鑑のような自然な風合いを透過背景のまま再現します。",
      },
      {
        title: "300/600 DPI透過PNG・SVG・PDF出力",
        body: "Excel・Word・PDF請求書に貼れる透過PNGに加え、実印・ゴム印制作に使えるベクターSVGにも対応。",
      },
      {
        title: "安心のローカル処理＋クラウド保存",
        body: "編集中の文字はブラウザ内でのみ描画されます。必要な印鑑だけをクラウドに保存してチームで再利用可能です。",
      },
    ],
    sectionHowTitle: "3ステップで電子印鑑を完成",
    steps: [
      {
        title: "1. 印影の形を選ぶ",
        body: "丸印（ハンコ）、角印、社印、日付印など6種類の専用レイアウトから選択します。",
      },
      {
        title: "2. 文字・朱肉色・かすれを調整",
        body: "氏名や社名を入力し、書体・かすれ具合・傾きをリアルタイムに調整します。",
      },
      {
        title: "3. 透過PNG・SVG・PDFで保存",
        body: "請求書・見積書へすぐに押印できる透過画像としてダウンロードできます。",
      },
    ],
    sectionFaqTitle: "よくある質問",
    faqs: [
      {
        q: "背景は完全に透明なPNGとして保存できますか？",
        a: "はい。無料ダウンロード（150 DPI）も高解像度（300/600 DPI）も完全透過PNGで出力されます。",
      },
      {
        q: "購入したクレジットに有効期限はありますか？",
        a: "いいえ。月額課金のない買い切りクレジット制で、有効期限はありません。",
      },
    ],
    footerTagline: "ブラウザで手軽に作成できる高精度な電子印鑑・角印・ベクタースタンプ。",
  },
  es: {
    code: "es",
    label: "ES",
    nativeName: "Español",
    htmlLang: "es",
    ogImage: "/og/locale-es.png",
    metaTitle: "StampBeam — Crear Sello de Empresa y Cuño Digital con CIF Online (PNG, SVG)",
    metaDescription:
      "Diseña sellos de empresa con CIF/NIF, sellos redondos, fechadores y sellos PAGADO en tu navegador. Exporta PNG transparente 300/600 DPI, SVG vectorial y PDF.",
    navStudio: "Estudio",
    navTemplates: "Plantillas",
    navPricing: "Precios",
    navLibrary: "Biblioteca",
    navSignIn: "Acceder",
    heroBadge: "Motor Vectorial y de Tinta 100 % en Navegador",
    heroTitle: "Crea Sellos de Empresa, CIF/NIF y Cuños Digitales en Segundos",
    heroSubtitle:
      "Diseña sellos corporativos redondos, sellos fiscales con CIF/NIF, fechadores y sellos con logotipo sin subir tus datos. Exporta PNG transparente 300/600 DPI, SVG y PDF.",
    ctaStart: "Abrir Estudio de Sellos",
    ctaTemplates: "Explorar 28 Plantillas",
    sectionTemplatesTitle: "28 plantillas de sellos listas para editar",
    sectionTemplatesSub:
      "Sellos de empresa S.L./S.A., PAGADO, APROBADO, CONFIDENCIAL, sellos notariales y marcas con logotipo.",
    sectionFeaturesTitle: "Acabado realista de tinta y precisión vectorial",
    features: [
      {
        title: "Bloque fiscal para CIF, NIF y dirección",
        body: "Organiza razón social, dirección, teléfono y CIF/NIF en una estructura limpia lista para facturas PDF.",
      },
      {
        title: "Textura de tinta envejecida ajustable",
        body: "Simula el grano natural del caucho sobre papel manteniendo un fondo 100 % transparente.",
      },
      {
        title: "PNG 300/600 DPI, SVG vectorial y PDF",
        body: "Descarga PNG transparente al instante o vectores SVG listos para fabricar un sello de caucho físico.",
      },
      {
        title: "Privacidad local y archivo en la nube",
        body: "Todo se dibuja en tu navegador; guarda plantillas en tu cuenta solo cuando quieras reutilizarlas.",
      },
    ],
    sectionHowTitle: "De plantilla a documento sellado en tres pasos",
    steps: [
      {
        title: "1. Elige forma o plantilla",
        body: "Selecciona sello redondo, ovalado, rectangular, fechador o bloque fiscal CIF.",
      },
      {
        title: "2. Personaliza texto, tinta y textura",
        body: "Edita líneas curvas, añade tu emblema y ajusta el color y desgaste de tinta.",
      },
      {
        title: "3. Descarga PNG, SVG o PDF",
        body: "Aplica el sello transparente sobre facturas y contratos o envíalo a imprenta.",
      },
    ],
    sectionFaqTitle: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Los sellos PNG se descargan con fondo transparente?",
        a: "Sí. Todos los PNG mantienen canal alfa transparente para colocarlos sobre PDF y Word sin recuadro blanco.",
      },
      {
        q: "¿Puedo usar el SVG para fabricar un sello físico?",
        a: "Sí. El archivo SVG vectorial es compatible con talleres de grabado láser y sellos automáticos.",
      },
    ],
    footerTagline: "Sellos corporativos, cuños digitales y vectores listos para impresión desde tu navegador.",
  },
  pt: {
    code: "pt",
    label: "PT",
    nativeName: "Português",
    htmlLang: "pt",
    ogImage: "/og/locale-pt.png",
    metaTitle: "StampBeam — Gerador de Carimbo CNPJ e Carimbo Digital Online (PNG, SVG)",
    metaDescription:
      "Crie carimbos CNPJ, carimbos redondos de empresa, carimbos PAGO/APROVADO e selos vetoriais direto no navegador. Exporte PNG transparente 300/600 DPI, SVG e PDF.",
    navStudio: "Estúdio",
    navTemplates: "Modelos",
    navPricing: "Preços",
    navLibrary: "Biblioteca",
    navSignIn: "Entrar",
    heroBadge: "Motor Vetorial e de Tinta 100 % no Navegador",
    heroTitle: "Crie Carimbos CNPJ, Selos Redondos e Carimbos Digitais em Segundos",
    heroSubtitle:
      "Monte carimbos de CNPJ com Razão Social e Inscrição Estadual, selos circulares e carimbos com logotipo localmente no navegador. Exporte PNG transparente 300/600 DPI, SVG e PDF.",
    ctaStart: "Abrir Estúdio",
    ctaTemplates: "Ver 28 Modelos",
    sectionTemplatesTitle: "28 modelos prontos de carimbos digitais",
    sectionTemplatesSub:
      "Carimbo CNPJ, selos corporativos redondos, datadores, PAGO, APROVADO, Hanko japonês e carimbos para embalagens.",
    sectionFeaturesTitle: "Realismo de carimbo físico com precisão vetorial",
    features: [
      {
        title: "Layout dedicado para Carimbo CNPJ",
        body: "Formate Razão Social, CNPJ, endereço, CEP e Inscrição Estadual com leitura impecável em contratos e recibos.",
      },
      {
        title: "Textura de tinta desgastada ajustável",
        body: "Aplique granulação natural de almofada de tinta preservando o fundo 100 % transparente.",
      },
      {
        title: "PNG 300/600 DPI, SVG vetorial e PDF",
        body: "Baixe PNG transparente imediato para PDFs ou SVG vetorial pronto para confecção de carimbo físico.",
      },
      {
        title: "Processamento privado no navegador",
        body: "Os dados da sua empresa ficam no seu dispositivo durante toda a edição.",
      },
    ],
    sectionHowTitle: "Seu carimbo pronto em três etapas",
    steps: [
      {
        title: "1. Escolha o formato",
        body: "Carimbo CNPJ, circular, oval, retangular datador ou selo com emblema.",
      },
      {
        title: "2. Personalize texto, cor e granulação",
        body: "Edite os campos, selecione tinta preta, azul ou vermelha e ajuste a inclinação.",
      },
      {
        title: "3. Exporte em PNG, SVG ou PDF",
        body: "Baixe com fundo transparente para assinar documentos ou envie o SVG para gravação.",
      },
    ],
    sectionFaqTitle: "Perguntas frequentes",
    faqs: [
      {
        q: "O carimbo PNG sai com fundo transparente?",
        a: "Sim. Tanto o download gratuito quanto o 300/600 DPI mantêm transparência total para aplicar em PDFs.",
      },
      {
        q: "Os créditos comprados expiram?",
        a: "Não. Os pacotes de créditos são de pagamento único, sem assinatura recorrente e sem prazo de validade.",
      },
    ],
    footerTagline: "Carimbos CNPJ, selos corporativos e carimbos vetoriais criados diretamente no navegador.",
  },
  pl: {
    code: "pl",
    label: "PL",
    nativeName: "Polski",
    htmlLang: "pl",
    ogImage: "/og/locale-pl.png",
    metaTitle: "StampBeam — Kreator Pieczątki Firmowej NIP/KRS Online (PNG, SVG, PDF)",
    metaDescription:
      "Stwórz pieczątkę firmową z NIP, REGON i KRS, pieczęć okrągłą oraz datownik lokalnie w przeglądarce. Eksport przezroczystego PNG 300/600 DPI, wektorowego SVG i PDF do druku.",
    navStudio: "Studio",
    navTemplates: "Szablony",
    navPricing: "Cennik",
    navLibrary: "Archiwum",
    navSignIn: "Zaloguj się",
    heroBadge: "Silnik Wektorowy i Tuszu 100% w Przeglądarce",
    heroTitle: "Zaprojektuj Pieczątkę Firmową NIP, REGON i KRS w Kilka Sekund",
    heroSubtitle:
      "Twórz polskie pieczątki firmowe 58×22 mm dla sp. z o.o. i JDG, okrągłe pieczęcie urzędowe oraz datowniki bez wysyłania danych na serwer. Eksportuj przezroczyste PNG 300/600 DPI, SVG i PDF.",
    ctaStart: "Otwórz Studio Pieczątek",
    ctaTemplates: "Przeglądaj 28 Szablonów",
    sectionTemplatesTitle: "28 gotowych szablonów pieczątek do personalizacji",
    sectionTemplatesSub:
      "Wybierz układ dla pieczątki firmowej z NIP/KRS, okrągłej pieczęci spółki, datownika biurowego lub stempla z logo.",
    sectionFeaturesTitle: "Autentyczny wygląd tuszu i precyzja grawerska",
    features: [
      {
        title: "Układ zgodny z polskimi fakturami (NIP, REGON, KRS)",
        body: "Czytelne wiersze na pełną nazwę firmy, adres siedziby, numer NIP, REGON oraz opcjonalnie KRS i numer BDO.",
      },
      {
        title: "Regulowana faktura tuszu z pełną przezroczystością",
        body: "Nadaj odbiciu naturalną ziarnistość poduszki tuszowej przy 100% kanale alfa — bez białego tła na fakturach PDF.",
      },
      {
        title: "PNG 300/600 DPI, Wektorowy SVG i PDF do Graweru",
        body: "Pobierz gotowy plik PNG do podpisywania dokumentów PDF albo czysty wektor SVG pod automaty Trodat i Wagraf.",
      },
      {
        title: "Prywatne renderowanie w przeglądarce",
        body: "Dane rejestrowe Twojej spółki pozostają wyłącznie na Twoim urządzeniu podczas całego projektowania.",
      },
    ],
    sectionHowTitle: "Gotowa pieczątka firmowa w trzech prostych krokach",
    steps: [
      {
        title: "1. Wybierz kształt i rozmiar",
        body: "Rozpocznij od prostokątnej pieczątki NIP 58×22 mm, pieczęci okrągłej, owalnej lub datownika.",
      },
      {
        title: "2. Wpisz dane firmy i dobierz tusz",
        body: "Wprowadź nazwę spółki, NIP, REGON, adres, wybierz kolor tuszu (kobalt, czerń, cynober) oraz stopień postarzenia.",
      },
      {
        title: "3. Pobierz PNG, SVG lub PDF",
        body: "Nałóż przezroczystą pieczątkę na umowę lub fakturę PDF albo wyślij plik SVG do punktu wyrobu pieczątek.",
      },
    ],
    sectionFaqTitle: "Najczęściej zadawane pytania",
    faqs: [
      {
        q: "Czy pobrana pieczątka PNG ma w pełni przezroczyste tło?",
        a: "Tak. Zarówno podgląd 150 DPI, jak i eksport Pro 300/600 DPI posiadają czysty kanał alfa, więc pieczątka nie zasłania linii tabeli na fakturach PDF.",
      },
      {
        q: "Czy plik SVG nadaje się do wykonania fizycznej pieczątki Trodat lub Wagraf?",
        a: "Tak. Eksportowany plik SVG zawiera precyzyjne krzywe wektorowe gotowe pod grawer laserowy gumki stemplarskiej.",
      },
      {
        q: "Czy wykupione kredyty mają termin ważności?",
        a: "Nie. StampBeam działa w modelu jednorazowych pakietów kredytów bez abonamentu — niewykorzystane kredyty nigdy nie wygasają.",
      },
      {
        q: "Czy moje dane NIP i KRS są przesyłane na serwer podczas edycji?",
        a: "Nie. Całe rysowanie Canvas i generowanie SVG odbywa się lokalnie w Twojej przeglądarce.",
      },
    ],
    footerTagline: "Cyfrowe pieczątki firmowe NIP/KRS, pieczęcie okrągłe i wektorowe stemple tworzone w przeglądarce.",
  },
  nl: {
    code: "nl",
    label: "NL",
    nativeName: "Nederlands",
    htmlLang: "nl",
    ogImage: "/og/locale-nl.png",
    metaTitle: "StampBeam — Bedrijfsstempel Maken met KvK & BTW-nummer (PNG, SVG, PDF)",
    metaDescription:
      "Ontwerp direct in je browser een professionele bedrijfsstempel met KvK-nummer, BTW-id, ronde bedrijfszegel of datumstempel. Exporteer 300/600 DPI transparante PNG, vector-SVG en drukklare PDF.",
    navStudio: "Studio",
    navTemplates: "Sjablonen",
    navPricing: "Prijzen",
    navLibrary: "Archief",
    navSignIn: "Inloggen",
    heroBadge: "Lokale Vector- & Inkt-Engine in je Browser",
    heroTitle: "Maak je Bedrijfsstempel met KvK & BTW-nummer in Enkele Seconden",
    heroSubtitle:
      "Ontwerp Nederlandse en Belgische bedrijfsstempels voor B.V., V.O.F. en eenmanszaken, ronde zegels en datumstempels lokaal op je apparaat. Exporteer 300/600 DPI transparante PNG, vector-SVG of PDF.",
    ctaStart: "Open Stempel Studio",
    ctaTemplates: "Bekijk 28 Sjablonen",
    sectionTemplatesTitle: "28 direct aanpasbare stempelsjablonen",
    sectionTemplatesSub:
      "Kies een sjabloon voor KvK-bedrijfsstempels, ronde vennootschapszegels, BETAALD/GOEDGEKEURD-stempels of stempels met bedrijfslogo.",
    sectionFeaturesTitle: "Realistische inktstructuur en vectorprecisie",
    features: [
      {
        title: "Gestructureerde indeling voor KvK, BTW & IBAN",
        body: "Plaats handelsnaam, vestigingsadres, KvK-nummer en BTW-identificatienummer strak uitgelijnd in een Trodat-formaat.",
      },
      {
        title: "Instelbare stempelkussen-textuur met transparantie",
        body: "Voeg subtiele inktkorrel toe voor een authentieke afdruk terwijl de achtergrond 100% transparant blijft op PDF-facturen.",
      },
      {
        title: "300/600 DPI PNG, Vector-SVG & Drukklare PDF",
        body: "Download direct een transparante PNG voor digitale offertes of een haarscherpe vector-SVG voor lasergravure.",
      },
      {
        title: "Privacy-first lokale verwerking",
        body: "Alle bedrijfsgegevens worden uitsluitend lokaal in je browser gerenderd zonder verplichte uploads.",
      },
    ],
    sectionHowTitle: "In drie stappen naar een professionele digitale stempel",
    steps: [
      {
        title: "1. Kies vorm en sjabloon",
        body: "Start met een rechthoekige KvK-bedrijfsstempel, ronde zegel, ovaal of datumstempel.",
      },
      {
        title: "2. Vul gegevens, inktkleur en structuur in",
        body: "Pas bedrijfsnaam, KvK-nummer, BTW-id, lettertype en inktkleur (kobaltblauw, zwart, vermiljoen) realtime aan.",
      },
      {
        title: "3. Exporteer naar PNG, SVG of PDF",
        body: "Gebruik de transparante PNG direct in PDF-contracten of stuur de vector-SVG naar een stempelmaker.",
      },
    ],
    sectionFaqTitle: "Veelgestelde vragen",
    faqs: [
      {
        q: "Heeft de geëxporteerde PNG-stempel een echte transparante achtergrond?",
        a: "Ja. Zowel gratis 150 DPI previews als 300/600 DPI Pro PNG's hebben een schoon alfakanaal zonder wit rechthoekig kader.",
      },
      {
        q: "Kan ik het SVG-bestand aanleveren voor een fysieke Trodat- of Colop-stempel?",
        a: "Ja. De wiskundige vectorpaden in het SVG-bestand zijn direct geschikt voor CO2-lasergravure van stempelplaatjes.",
      },
      {
        q: "Zit ik vast aan een maandelijks abonnement?",
        a: "Nee. StampBeam werkt met eenmalige creditpakketten zonder terugkerende kosten en credits verlopen nooit.",
      },
      {
        q: "Werkt de studio ook voor Belgische ondernemingsnummers (BE / KBO)?",
        a: "Zeker. Je kunt vrij elk KvK-, KBO- of BTW-nummer invoeren en de tekstregels volledig naar wens indelen.",
      },
    ],
    footerTagline: "Professionele bedrijfsstempels met KvK/BTW, ronde zegels en vectorstempels direct in je browser.",
  },
  it: {
    code: "it",
    label: "IT",
    nativeName: "Italiano",
    htmlLang: "it",
    ogImage: "/og/locale-it.png",
    metaTitle: "StampBeam — Crea Timbro Aziendale con Partita IVA Online (PNG, SVG, PDF)",
    metaDescription:
      "Progetta timbri aziendali con Partita IVA, Codice Fiscale, REA e PEC, timbri tondi e datari direttamente nel browser. Esporta PNG trasparente 300/600 DPI, SVG vettoriale e PDF.",
    navStudio: "Studio",
    navTemplates: "Modelli",
    navPricing: "Prezzi",
    navLibrary: "Archivio",
    navSignIn: "Accedi",
    heroBadge: "Motore Vettoriale e Inchiostro 100% nel Browser",
    heroTitle: "Crea il tuo Timbro Aziendale con Partita IVA, REA e PEC in Pochi Secondi",
    heroSubtitle:
      "Realizza timbri rettangolari per S.r.l., S.p.A. e ditte individuali, sigilli tondi professionali e datari in locale. Esporta PNG trasparente 300/600 DPI, SVG vettoriale o PDF pronto per la stampa.",
    ctaStart: "Apri lo Studio Timbri",
    ctaTemplates: "Esplora 28 Modelli",
    sectionTemplatesTitle: "28 modelli di timbri pronti da personalizzare",
    sectionTemplatesSub:
      "Timbri aziendali con P.IVA e REA, timbri tondi per studi tecnici, timbri PAGATO/APPROVATO e timbri con logo aziendale.",
    sectionFeaturesTitle: "Realismo d'inchiostro e precisione vettoriale",
    features: [
      {
        title: "Impaginazione completa per P.IVA, REA e PEC",
        body: "Allinea ragione sociale, sede legale, Partita IVA, Codice Fiscale, iscrizione REA e indirizzo PEC in formato Trodat 4913.",
      },
      {
        title: "Grana d'inchiostro regolabile su sfondo trasparente",
        body: "Simula la pressione reale del tampone mantenendo il canale alfa al 100% trasparente su fatture e contratti PDF.",
      },
      {
        title: "PNG 300/600 DPI, SVG Vettoriale e PDF di Stampa",
        body: "Scarica un PNG nitido per documenti digitali oppure un tracciato SVG vettoriale pronto per l'incisione laser del timbro fisico.",
      },
      {
        title: "Elaborazione locale nel rispetto della privacy",
        body: "Tutti i dati societari restano sul tuo dispositivo durante la creazione, senza caricamenti obbligatori.",
      },
    ],
    sectionHowTitle: "Il tuo timbro aziendale pronto in tre passaggi",
    steps: [
      {
        title: "1. Scegli formato e modello",
        body: "Seleziona timbro aziendale P.IVA, sigillo circolare, timbro ovale o datario da ufficio.",
      },
      {
        title: "2. Inserisci testi, inchiostro e texture",
        body: "Compila ragione sociale, P.IVA e sede, scegli il colore (blu cobalto, nero, rosso) e regola l'effetto timbro.",
      },
      {
        title: "3. Esporta in PNG, SVG o PDF",
        body: "Applica il PNG trasparente su preventivi e DDT oppure invia il file SVG al timbrificio.",
      },
    ],
    sectionFaqTitle: "Domande frequenti",
    faqs: [
      {
        q: "Il timbro PNG scaricato ha lo sfondo completamente trasparente?",
        a: "Sì. Ogni file PNG esportato mantiene il canale alfa trasparente per sovrapporsi ai PDF senza alcun rettangolo bianco.",
      },
      {
        q: "Posso usare il file SVG per far produrre un timbro autoinchiostrante Trodat o Colop?",
        a: "Sì. L'SVG generato utilizza tracciati vettoriali puri ideali per l'incisione laser su gomma.",
      },
      {
        q: "I crediti acquistati hanno una scadenza o un rinnovo mensile?",
        a: "No. I pacchetti crediti sono a pagamento unico senza abbonamento e non scadono mai.",
      },
      {
        q: "Il timbro digitale sostituisce la firma digitale qualificata (FEQ)?",
        a: "No. Il timbro grafico identifica l'azienda su documenti commerciali e DDT; per atti che richiedono valore legale FEQ/eIDAS va abbinato a firma digitale certificata.",
      },
    ],
    footerTagline: "Timbri aziendali con Partita IVA, sigilli tondi e timbri vettoriali creati direttamente nel browser.",
  },
  sv: {
    code: "sv",
    label: "SV",
    nativeName: "Svenska",
    htmlLang: "sv",
    ogImage: "/og/locale-sv.png",
    metaTitle: "StampBeam — Skapa Företagsstämpel Online med Org.nr (PNG, SVG, PDF)",
    metaDescription:
      "Designa företagsstämplar med organisationsnummer, momsreg.nr, runda sigill och datumstämplar direkt i webbläsaren. Exportera 300/600 DPI transparent PNG, vektor-SVG och tryckklar PDF.",
    navStudio: "Studio",
    navTemplates: "Mallar",
    navPricing: "Priser",
    navLibrary: "Arkiv",
    navSignIn: "Logga in",
    heroBadge: "Lokal Vektor- & Stämpelmotor i Webbläsaren",
    heroTitle: "Skapa Företagsstämpel med Org.nr & Momsreg.nr på Sekunder",
    heroSubtitle:
      "Utforma svenska företagsstämplar för AB och enskild firma, runda bolagssigill och datumstämplar lokalt på din enhet. Exportera transparent PNG i 300/600 DPI, vektor-SVG eller PDF.",
    ctaStart: "Öppna Stämpelstudion",
    ctaTemplates: "Utforska 28 Mallar",
    sectionTemplatesTitle: "28 färdiga stämpelmallar att anpassa",
    sectionTemplatesSub:
      "Välj mall för svensk företagsstämpel med org.nr, runt bolagssigill, BETALD/GODKÄND-stämpel eller logotypstämpel.",
    sectionFeaturesTitle: "Äkta stämpelkänsla och vektorprecision",
    features: [
      {
        title: "Tydlig layout för Org.nr, F-skatt & Momsreg.nr",
        body: "Strukturera bolagsnamn (AB), adress, organisationsnummer (XXXXXX-XXXX) och SE-momsnummer i balanserade rader.",
      },
      {
        title: "Justera bläcktextur med 100 % transparens",
        body: "Lägg till diskret stämpeldyna-struktur utan vit bakgrund så att tabeller och signaturer i PDF syns tydligt.",
      },
      {
        title: "300/600 DPI PNG, Vektor-SVG & Tryck-PDF",
        body: "Ladda ner transparent PNG för digitala fakturor och avtal, eller ren SVG-vektor för lasergravyr hos stämpeltillverkare.",
      },
      {
        title: "Lokal behandling utan onödig delning",
        body: "All ritning sker i din webbläsare — känsliga företagsuppgifter stannar på din egen dator.",
      },
    ],
    sectionHowTitle: "Färdig företagsstämpel i tre enkla steg",
    steps: [
      {
        title: "1. Välj form och mall",
        body: "Börja med rektangulär företagsstämpel, runt sigill, oval stämpel eller datumstämpel.",
      },
      {
        title: "2. Anpassa text, bläckfärg och kornighet",
        body: "Ange företagsnamn, org.nr och kontaktuppgifter samt välj koboltblå, svart eller röd stämpelfärg.",
      },
      {
        title: "3. Exportera PNG, SVG eller PDF",
        body: "Placera din transparenta PNG direkt på PDF-fakturor eller beställ en fysisk Trodat-stämpel med SVG-filen.",
      },
    ],
    sectionFaqTitle: "Vanliga frågor",
    faqs: [
      {
        q: "Blir bakgrunden helt transparent på PNG-stämpeln?",
        a: "Ja. Alla PNG-exporter har en äkta alfakanal så att ingen vit ruta täcker texten i dina PDF-dokument.",
      },
      {
        q: "Kan SVG-filen användas för fysisk gummistämpel?",
        a: "Ja. Den matematiska SVG-filen är anpassad för CO2-lasergravyr till Trodat- och Colop-stämplar.",
      },
      {
        q: "Har köpta krediter någon bindningstid eller utgångsdatum?",
        a: "Nej. StampBeam erbjuder engångspaket utan prenumeration och dina krediter gäller tills vidare.",
      },
      {
        q: "Ersätter en digital företagsstämpel BankID-signering?",
        a: "Nej. En grafisk stämpel märker fakturor, följesedlar och protokoll visuellt, men ersätter inte juridisk e-legitimation där avtal kräver det.",
      },
    ],
    footerTagline: "Digitala företagsstämplar med org.nr, bolagssigill och vektorstämplar direkt i webbläsaren.",
  },
  nb: {
    code: "nb",
    label: "NB",
    nativeName: "Norsk Bokmål",
    htmlLang: "nb",
    ogImage: "/og/locale-nb.png",
    metaTitle: "StampBeam — Lag Firmastempel Online med Org.nr MVA (PNG, SVG, PDF)",
    metaDescription:
      "Design firmastempel med organisasjonsnummer (Org.nr MVA), runde selskapssegl og datostempler lokalt i nettleseren. Eksporter 300/600 DPI gjennomsiktig PNG, vektor-SVG og trykkklar PDF.",
    navStudio: "Studio",
    navTemplates: "Maler",
    navPricing: "Priser",
    navLibrary: "Arkiv",
    navSignIn: "Logg inn",
    heroBadge: "Lokal Vektor- & Stempelmotor i Nettleseren",
    heroTitle: "Lag Firmastempel med Org.nr & MVA-merking på Sekunder",
    heroSubtitle:
      "Utform norske firmastempler for AS og ENK, runde segl og kontorstempler rett i nettleseren. Last ned gjennomsiktig PNG (300/600 DPI), vektor-SVG eller utskriftsklar PDF.",
    ctaStart: "Åpne Stempelstudio",
    ctaTemplates: "Se 28 Maler",
    sectionTemplatesTitle: "28 klare stempelmaler du kan tilpasse",
    sectionTemplatesSub:
      "Velg ferdige oppsett for norsk firmastempel med org.nr MVA, rundt selskapssegl, BETALT/GODKJENT eller logostempel.",
    sectionFeaturesTitle: "Realistisk stempelsverte og skarpe vektorer",
    features: [
      {
        title: "Skreddersydd oppsett for Org.nr og MVA",
        body: "Plasser foretaksnavn (AS/ENK), forretningsadresse og 9-sifret organisasjonsnummer med MVA-tillegg i ryddige linjer.",
      },
      {
        title: "Justerbar blekktekstur med full gjennomsiktighet",
        body: "Gi stempelet naturlig stempelpute-preg uten hvit bakgrunn når du legger det på PDF-fakturaer og kontrakter.",
      },
      {
        title: "300/600 DPI PNG, Vektor-SVG & Trykk-PDF",
        body: "Eksporter høyoppløselig PNG for digital signering eller skalerbar SVG klar for gravering av fysisk Trodat-stempel.",
      },
      {
        title: "Personvern først — lokal gjengivelse",
        body: "All redigering foregår lokalt i nettleseren din slik at bedriftsdata ikke sendes unødig videre.",
      },
    ],
    sectionHowTitle: "Slik lager du et firmastempel i tre steg",
    steps: [
      {
        title: "1. Velg form og mal",
        body: "Start med rektangulært firmastempel, rundt segl, ovalt stempel eller datostempel.",
      },
      {
        title: "2. Tilpass tekst, blekkfarge og slitasje",
        body: "Skriv inn foretaksnavn, Org.nr MVA og adresse, og velg koboltblå, sort eller rød farge.",
      },
      {
        title: "3. Last ned PNG, SVG eller PDF",
        body: "Sett inn gjennomsiktig PNG i PDF-dokumenter eller send SVG-filen rett til et stempelverksted.",
      },
    ],
    sectionFaqTitle: "Ofte stilte spørsmål",
    faqs: [
      {
        q: "Har PNG-stempelet helt gjennomsiktig bakgrunn?",
        a: "Ja. Både gratis forhåndsvisning og 300/600 DPI Pro PNG har ekte alfakanal uten hvit firkant.",
      },
      {
        q: "Kan SVG-filen brukes til å lage et fysisk selvblekkende stempel?",
        a: "Ja. Vektor-SVG-filen har rene kurver som passer direkte til lasergravering av gummistempler.",
      },
      {
        q: "Utløper kjøpte kreditter etter en periode?",
        a: "Nei. StampBeam bruker engangspakker uten abonnement, og kredittene utløper aldri.",
      },
      {
        q: "Trenger jeg MVA-tillegget på firmastempelet?",
        a: "Hvis foretaket er registrert i Merverdiavgiftsregisteret, skal bokstavene MVA stå bak organisasjonsnummeret på salgsdokumenter.",
      },
    ],
    footerTagline: "Digitale firmastempler med Org.nr MVA, runde segl og vektorstempler laget direkte i nettleseren.",
  },
  da: {
    code: "da",
    label: "DA",
    nativeName: "Dansk",
    htmlLang: "da",
    ogImage: "/og/locale-da.png",
    metaTitle: "StampBeam — Lav Firmastempel Online med CVR-nummer (PNG, SVG, PDF)",
    metaDescription:
      "Design firmastempler med CVR-nummer, runde selskabssegl og datostempler direkte i browseren. Eksportér 300/600 DPI gennemsigtig PNG, vektor-SVG og trykklar PDF.",
    navStudio: "Studio",
    navTemplates: "Skabeloner",
    navPricing: "Priser",
    navLibrary: "Arkiv",
    navSignIn: "Log ind",
    heroBadge: "Lokal Vektor- & Stempelmotor i Browseren",
    heroTitle: "Lav Firmastempel med CVR-nummer & Virksomhedsdata på Sekunder",
    heroSubtitle:
      "Design danske firmastempler til ApS, A/S og enkeltmandsvirksomheder, runde segl og datostempler lokalt på din enhed. Eksportér gennemsigtig PNG i 300/600 DPI, vektor-SVG eller PDF.",
    ctaStart: "Åbn Stempelstudio",
    ctaTemplates: "Udforsk 28 Skabeloner",
    sectionTemplatesTitle: "28 brugsklare stempelskabeloner",
    sectionTemplatesSub:
      "Vælg skabelon til dansk firmastempel med CVR-nr., rundt firmasegl, BETALT/GODKENDT-stempel eller logostempel.",
    sectionFeaturesTitle: "Autentisk stempelfarve og skarp vektorpræcision",
    features: [
      {
        title: "Klart layout til CVR-nr., adresse og kontakt",
        body: "Opstil selskabsnavn (ApS/A/S), adresse, 8-cifret CVR-nummer og eventuel bankkonto eller mail i et skarpt Trodat-format.",
      },
      {
        title: "Justerbar blækstruktur med ægte gennemsigtighed",
        body: "Skab et naturligt stempelaftryk uden hvid baggrund, så tekst og tabeller på PDF-fakturaer forbliver synlige.",
      },
      {
        title: "300/600 DPI PNG, Vektor-SVG & Tryk-PDF",
        body: "Download øjeblikkeligt gennemsigtig PNG til digitale dokumenter eller ren vektor-SVG til lasergravering.",
      },
      {
        title: "Privat lokal behandling i browseren",
        body: "Dine virksomhedsoplysninger forbliver på din egen computer, mens du designer og tilpasser stemplet.",
      },
    ],
    sectionHowTitle: "Dit nye firmastempel klar i tre trin",
    steps: [
      {
        title: "1. Vælg form og skabelon",
        body: "Start med rektangulært CVR-firmastempel, rundt segl, ovalt stempel eller datostempel.",
      },
      {
        title: "2. Tilpas tekst, farve og slitage",
        body: "Indtast virksomhedsnavn, CVR-nummer og adresse samt vælg koboltblå, sort eller rød stempelfarve.",
      },
      {
        title: "3. Eksportér PNG, SVG eller PDF",
        body: "Indsæt den gennemsigtige PNG i PDF-fakturaer eller send SVG-filen til en dansk stempelproducent.",
      },
    ],
    sectionFaqTitle: "Ofte stillede spørgsmål",
    faqs: [
      {
        q: "Er baggrunden på PNG-stemplet helt gennemsigtig?",
        a: "Ja. Alle PNG-filer leveres med ægte alfakanal, så der aldrig kommer en hvid firkant hen over dine PDF-sider.",
      },
      {
        q: "Kan jeg bruge SVG-filen til et fysisk Trodat- eller Colop-stempel?",
        a: "Ja. Den rene vektor-SVG kan anvendes direkte til lasergravering af fysiske gummistempler.",
      },
      {
        q: "Er der løbende abonnement på kreditter?",
        a: "Nej. Du køber engangspakker med kreditter, som aldrig udløber.",
      },
      {
        q: "Skal CVR-nummeret stå på et dansk firmastempel?",
        a: "For fakturaer, ordrebekræftelser og officielle forretningsdokumenter er det god praksis og lovkrav i CVR-sammenhæng at angive det 8-cifrede CVR-nummer tydeligt.",
      },
    ],
    footerTagline: "Digitale firmastempler med CVR-nummer, runde segl og vektorstempler direkte i browseren.",
  },
  fi: {
    code: "fi",
    label: "FI",
    nativeName: "Suomi",
    htmlLang: "fi",
    ogImage: "/og/locale-fi.png",
    metaTitle: "StampBeam — Luo Yritysleimasin Verkossa Y-tunnuksella (PNG, SVG, PDF)",
    metaDescription:
      "Suunnittele yritysleimasin Y-tunnuksella ja ALV-numerolla, pyöreä yhtiöleima tai päivämääräleimasin suoraan selaimessa. Vie 300/600 DPI läpinäkyvä PNG, vektori-SVG ja painovalmis PDF.",
    navStudio: "Studio",
    navTemplates: "Mallit",
    navPricing: "Hinnasto",
    navLibrary: "Arkisto",
    navSignIn: "Kirjaudu",
    heroBadge: "Selainpohjainen Vektori- & Mustemoottori",
    heroTitle: "Suunnittele Yritysleimasin Y-tunnuksella & ALV-tiedolla Sekunneissa",
    heroSubtitle:
      "Luo suomalaiset yritysleimasimet Oy:lle ja toiminimelle, pyöreät yhtiösinetit ja kuittausleimat paikallisesti selaimessa. Lataa läpinäkyvä 300/600 DPI PNG, vektori-SVG tai PDF.",
    ctaStart: "Avaa Leimasinstudio",
    ctaTemplates: "Selaa 28 Mallia",
    sectionTemplatesTitle: "28 muokattavaa leimasinmallia yrityksille",
    sectionTemplatesSub:
      "Valitse valmis pohja Y-tunnusleimasimelle, pyöreälle yhtiöleimalle, MAKSETTU/HYVÄKSYTTY-leimalle tai logoleimasimelle.",
    sectionFeaturesTitle: "Aito leimasinmusteen tuntu ja vektoritarkkuus",
    features: [
      {
        title: "Selkeä rakenne Y-tunnukselle, ALV-numerolle ja osoitteelle",
        body: "Järjestä yrityksen nimi (Oy/Tmi), käyntiosoite, 7+1-merkkinen Y-tunnus ja FI-ALV-tunniste siistiin Trodat-kokoon.",
      },
      {
        title: "Säädettävä musteen tekstuuri läpinäkyvällä taustalla",
        body: "Lisää hienovaraista leimasintyynyn rakeisuutta säilyttäen 100 % läpinäkyvän alfakanavan PDF-laskuilla.",
      },
      {
        title: "300/600 DPI PNG, Vektori-SVG & Paino-PDF",
        body: "Lataa tarkka PNG sähköisiin sopimuksiin tai matemaattinen SVG-vektori fyysisen kumileimasimen laserkaiverrukseen.",
      },
      {
        title: "Yksityinen paikallinen käsittely selaimessa",
        body: "Yritystietosi renderöidään suoraan omalla laitteellasi ilman tarpeettomia palvelinlatauksia.",
      },
    ],
    sectionHowTitle: "Valmis yritysleimasin kolmessa vaiheessa",
    steps: [
      {
        title: "1. Valitse muoto ja malli",
        body: "Aloita suorakaiteen muotoisesta Y-tunnusleimasimesta, pyöreästä sinetistä, soikiosta tai päiväleimasimesta.",
      },
      {
        title: "2. Muokkaa teksti, muste ja kuluma",
        body: "Syötä yrityksen tiedot, Y-tunnus ja kotipaikka sekä valitse koboltinsininen, musta tai punainen muste.",
      },
      {
        title: "3. Vie PNG-, SVG- tai PDF-tiedostona",
        body: "Liitä läpinäkyvä PNG suoraan PDF-laskuihin tai toimita SVG-tiedosto leimasinvalmistajalle.",
      },
    ],
    sectionFaqTitle: "Usein kysytyt kysymykset",
    faqs: [
      {
        q: "Onko ladattu PNG-leimasin täysin läpinäkyvätaustainen?",
        a: "Kyllä. Kaikki PNG-viennit sisältävät puhtaan alfakanavan ilman valkoista taustalaatikkoa.",
      },
      {
        q: "Voinko tilata fyysisen Trodat- tai Colop-leimasimen SVG-tiedostolla?",
        a: "Kyllä. Vektori-SVG sisältää terävät polut, jotka soveltuvat suoraan kumileimasimen laserkaiverrukseen.",
      },
      {
        q: "Vanhenevatko ostetut krediitit ajan myötä?",
        a: "Eivät. StampBeam käyttää kertamaksullisia krediittipaketteja ilman kuukausitilausta, eivätkä krediitit vanhene.",
      },
      {
        q: "Korvaako digitaalinen yritysleimasin vahvan sähköisen allekirjoituksen?",
        a: "Ei. Visuaalinen leimasin varmentaa laskut, lähetteet ja sisäiset dokumentit, mutta viranomaisvaatimusten mukainen vahva sähköinen allekirjoitus vaatii erillisen varmennepalvelun.",
      },
    ],
    footerTagline: "Digitaaliset yritysleimasimet Y-tunnuksella, pyöreät sinetit ja vektorileimat suoraan selaimessa.",
  },
};

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function getLocaleDict(locale: string): LocaleDictionary {
  if (isLocale(locale)) return LOCALE_DICT[locale];
  return LOCALE_DICT.en;
}

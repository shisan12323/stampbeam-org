export const SUPPORTED_LOCALES = ["en", "de", "fr", "ja", "es", "pt"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const NON_EN_LOCALES = ["de", "fr", "ja", "es", "pt"] as const;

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
};

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function getLocaleDict(locale: string): LocaleDictionary {
  if (isLocale(locale)) return LOCALE_DICT[locale];
  return LOCALE_DICT.en;
}

(function () {
  const languages = ["en", "jp", "es", "fr", "de", "it", "ko", "ru", "nl"];
  const rows = [
    ["alegria", "joy|happy|happiness", "喜び|幸せ|楽しい", "alegría|feliz|felicidad", "joie|heureux|bonheur", "freude|glücklich|fröhlich", "gioia|felice|felicità", "기쁨|행복|즐거운", "радость|счастье|весёлый", "vreugde|blij|geluk"],
    ["tristeza|melancolia", "sadness|sad|melancholy", "悲しみ|悲しい|憂鬱", "tristeza|triste|melancolía", "tristesse|triste|mélancolie", "traurigkeit|traurig|melancholie", "tristezza|triste|malinconia", "슬픔|슬픈|우울", "грусть|грустный|меланхолия", "verdriet|droevig|melancholie"],
    ["raiva", "anger|angry|rage", "怒り|怒る", "ira|enojo|enfadado", "colère|furieux", "wut|ärger|zorn", "rabbia|arrabbiato", "분노|화난", "гнев|злость|ярость", "woede|boos"],
    ["calma|serenidade", "calm|serene|relaxed", "落ち着き|穏やか|リラックス", "calma|sereno|relajado", "calme|serein|détendu", "ruhe|ruhig|entspannt", "calma|sereno|rilassato", "차분함|평온|편안한", "спокойствие|спокойный|расслабленный", "kalm|rustig|ontspannen"],
    ["amor|romance", "love|romance|romantic", "愛|恋|ロマンス", "amor|romance|romántico", "amour|romance|romantique", "liebe|romantik|romantisch", "amore|romanticismo|romantico", "사랑|로맨스|낭만적인", "любовь|романтика|романтичный", "liefde|romantiek|romantisch"],
    ["medo|horror", "fear|afraid|horror|scary", "恐れ|怖い|恐怖|ホラー", "miedo|terror|horror", "peur|terreur|horreur", "angst|horror|gruselig", "paura|terrore|horror", "두려움|공포|호러", "страх|ужас|хоррор", "angst|horror|eng"],
    ["ansiedade", "anxiety|anxious|uneasy", "不安|心配", "ansiedad|ansioso|inquieto", "anxiété|anxieux|inquiet", "nervös|unruhig|angst", "ansia|ansioso|inquieto", "불안|초조", "тревога|тревожный|беспокойство", "angst|nerveus|onrustig"],
    ["nostalgia|saudade", "nostalgia|nostalgic|longing", "懐かしい|ノスタルジア|郷愁", "nostalgia|nostálgico|añoranza", "nostalgie|nostalgique", "nostalgie|nostalgisch|sehnsucht", "nostalgia|nostalgico", "향수|그리움", "ностальгия|тоска", "nostalgie|heimwee"],
    ["esperanca|otimismo", "hope|hopeful|optimistic", "希望|楽観的", "esperanza|optimista", "espoir|optimiste", "hoffnung|optimistisch", "speranza|ottimista", "희망|낙관적인", "надежда|оптимистичный", "hoop|optimistisch"],
    ["solidao", "loneliness|lonely|solitude", "孤独|ひとり", "soledad|solitario", "solitude|seul", "einsamkeit|einsam", "solitudine|solo", "외로움|고독", "одиночество|одинокий", "eenzaamheid|eenzaam"],
    ["energia|vibrante", "energy|energetic|vibrant", "エネルギー|元気|鮮やか", "energía|enérgico|vibrante", "énergie|énergique|vibrant", "energie|energisch|lebendig", "energia|energico|vivace", "에너지|활기찬|선명한", "энергия|энергичный|яркий", "energie|energiek|levendig"],
    ["natureza|floresta", "nature|forest|woods|jungle", "自然|森|森林|ジャングル", "naturaleza|bosque|selva", "nature|forêt|bois|jungle", "natur|wald|dschungel", "natura|foresta|bosco|giungla", "자연|숲|정글", "природа|лес|джунгли", "natuur|bos|woud|jungle"],
    ["mar|oceano|praia", "sea|ocean|beach|coast", "海|海洋|ビーチ|海辺", "mar|océano|playa|costa", "mer|océan|plage|côte", "meer|ozean|strand|küste", "mare|oceano|spiaggia|costa", "바다|해양|해변|해안", "море|океан|пляж|побережье", "zee|oceaan|strand|kust"],
    ["chuva", "rain|rainy|storm", "雨|雨の|嵐", "lluvia|lluvioso|tormenta", "pluie|pluvieux|orage", "regen|regnerisch|sturm", "pioggia|piovoso|tempesta", "비|비오는|폭풍", "дождь|дождливый|буря", "regen|regenachtig|storm"],
    ["neve|inverno|frio", "snow|winter|cold|cool", "雪|冬|寒い|寒色", "nieve|invierno|frío|fresco", "neige|hiver|froid|frais", "schnee|winter|kalt|kühl", "neve|inverno|freddo|fresco", "눈|겨울|차가운|한색", "снег|зима|холодный|прохладный", "sneeuw|winter|koud|koel"],
    ["deserto", "desert|sand|sahara", "砂漠|砂|サハラ", "desierto|arena|sáhara", "désert|sable|sahara", "wüste|sand|sahara", "deserto|sabbia|sahara", "사막|모래|사하라", "пустыня|песок|сахара", "woestijn|zand|sahara"],
    ["noite|escuro", "night|dark|nighttime", "夜|暗い|夜間", "noche|oscuro|nocturno", "nuit|sombre|nocturne", "nacht|dunkel|nächtlich", "notte|scuro|notturno", "밤|어두운|야간", "ночь|тёмный|ночной", "nacht|donker|nachtelijk"],
    ["cidade|urbano", "city|urban|street", "都市|街|都会", "ciudad|urbano|calle", "ville|urbain|rue", "stadt|urban|straße", "città|urbano|strada", "도시|거리|도심", "город|городской|улица", "stad|stedelijk|straat"],
    ["outono", "autumn|fall", "秋", "otoño", "automne", "herbst", "autunno", "가을", "осень", "herfst"],
    ["verao|quente", "summer|warm|summery", "夏|暖色|暖かい", "verano|cálido|veraniego", "été|chaud|estival", "sommer|warm|sommerlich", "estate|caldo|estivo", "여름|난색|따뜻한", "лето|тёплый|летний", "zomer|warm|zomers"],
    ["vermelho", "red", "赤|赤色", "rojo", "rouge", "rot", "rosso", "빨강|빨간색", "красный", "rood"],
    ["azul", "blue", "青|青色", "azul", "bleu", "blau", "blu|azzurro", "파랑|파란색", "синий|голубой", "blauw"],
    ["verde", "green", "緑|緑色", "verde", "vert", "grün", "verde", "초록|녹색", "зелёный", "groen"],
    ["amarelo", "yellow", "黄|黄色", "amarillo", "jaune", "gelb", "giallo", "노랑|노란색", "жёлтый", "geel"],
    ["rosa", "pink", "ピンク|桃色", "rosa", "rose", "rosa|pink", "rosa", "분홍|핑크", "розовый", "roze"],
    ["roxo", "purple|violet", "紫|紫色", "morado|violeta", "violet|pourpre", "lila|violett", "viola|porpora", "보라|보라색", "фиолетовый|пурпурный", "paars|violet"],
    ["laranja", "orange", "オレンジ", "naranja", "orange", "orange", "arancione", "주황", "оранжевый", "oranje"],
    ["preto", "black", "黒", "negro", "noir", "schwarz", "nero", "검정", "чёрный", "zwart"],
    ["branco|claro", "white|light|bright", "白|明るい", "blanco|claro|luminoso", "blanc|clair|lumineux", "weiß|hell", "bianco|chiaro|luminoso", "흰색|밝은", "белый|светлый|яркий", "wit|licht|helder"],
    ["cinza", "gray|grey", "灰色|グレー", "gris", "gris", "grau", "grigio", "회색", "серый", "grijs"],
    ["dourado", "gold|golden", "金|ゴールド", "dorado|oro", "doré|or", "gold|golden", "dorato|oro", "금색|골드", "золотой|золото", "goud|gouden"],
    ["minimalista|limpo", "minimal|minimalist|clean", "ミニマル|ミニマリスト|クリーン", "minimal|minimalista|limpio", "minimal|minimaliste|épuré", "minimal|minimalistisch|sauber", "minimal|minimalista|pulito", "미니멀|미니멀리스트|깔끔한", "минимализм|минималистичный|чистый", "minimaal|minimalistisch|strak"],
    ["luxo|elegante", "luxury|luxurious|elegant|premium", "高級|豪華|エレガント", "lujo|lujoso|elegante|premium", "luxe|luxueux|élégant|premium", "luxus|luxuriös|elegant|premium", "lusso|lussuoso|elegante|premium", "럭셔리|고급|우아한", "роскошь|роскошный|элегантный|премиум", "luxe|luxueus|elegant|premium"],
    ["retro|vintage", "retro|vintage|old school", "レトロ|ヴィンテージ", "retro|vintage|antiguo", "rétro|vintage|ancien", "retro|vintage|altmodisch", "retrò|vintage|vecchio stile", "레트로|빈티지", "ретро|винтаж|старинный", "retro|vintage|ouderwets"],
    ["cyberpunk|neon", "cyberpunk|neon|futuristic", "サイバーパンク|ネオン|未来的", "cyberpunk|neón|futurista", "cyberpunk|néon|futuriste", "cyberpunk|neon|futuristisch", "cyberpunk|neon|futuristico", "사이버펑크|네온|미래적인", "киберпанк|неон|футуристический", "cyberpunk|neon|futuristisch"],
    ["pastel|suave", "pastel|soft|gentle", "パステル|柔らかい|優しい", "pastel|suave|delicado", "pastel|doux|délicat", "pastell|weich|sanft", "pastello|morbido|delicato", "파스텔|부드러운|은은한", "пастель|мягкий|нежный", "pastel|zacht|subtiel"],
    ["fantasia|magico", "fantasy|magic|magical", "ファンタジー|魔法|幻想的", "fantasía|magia|mágico", "fantaisie|magie|magique", "fantasie|magie|magisch", "fantasia|magia|magico", "판타지|마법|환상적인", "фэнтези|магия|волшебный", "fantasie|magie|magisch"],
    ["kawaii|fofo", "kawaii|cute|adorable", "かわいい|キュート", "kawaii|lindo|adorable", "kawaii|mignon|adorable", "kawaii|süß|niedlich", "kawaii|carino|adorabile", "카와이|귀여운|사랑스러운", "кавай|милый|очаровательный", "kawaii|schattig|lief"],
    ["anime|manga", "anime|manga|japanese animation", "アニメ|漫画|マンガ", "anime|manga|animación japonesa", "anime|manga|animation japonaise", "anime|manga|japanische animation", "anime|manga|animazione giapponese", "애니메이션|만화|망가", "аниме|манга|японская анимация", "anime|manga|japanse animatie"],
    ["site|ui|interface", "website|site|ui|interface|web design", "ウェブサイト|サイト|UI|インターフェース", "sitio web|web|ui|interfaz|diseño web", "site web|web|ui|interface|design web", "webseite|website|ui|oberfläche|webdesign", "sito web|web|ui|interfaccia|web design", "웹사이트|사이트|UI|인터페이스|웹 디자인", "сайт|веб-сайт|интерфейс|веб-дизайн", "website|site|ui|interface|webdesign"],
    ["dashboard|grafico", "dashboard|chart|graph|data visualization", "ダッシュボード|グラフ|チャート|データ可視化", "panel|gráfico|visualización de datos", "tableau de bord|graphique|visualisation de données", "dashboard|diagramm|datenvisualisierung", "dashboard|grafico|visualizzazione dati", "대시보드|차트|그래프|데이터 시각화", "дашборд|график|диаграмма|визуализация данных", "dashboard|grafiek|diagram|datavisualisatie"],
    ["poster|ilustracao", "poster|illustration|artwork", "ポスター|イラスト|アート", "póster|ilustración|arte", "affiche|illustration|art", "poster|illustration|kunstwerk", "poster|illustrazione|arte", "포스터|일러스트|아트워크", "постер|иллюстрация|арт", "poster|illustratie|kunstwerk"],
    ["capa|livro", "book|book cover|cover", "本|表紙|ブックカバー", "libro|portada|cubierta", "livre|couverture", "buch|buchcover|umschlag", "libro|copertina", "책|책 표지|표지", "книга|обложка", "boek|boekomslag|omslag"],
    ["logo|branding", "logo|branding|brand", "ロゴ|ブランディング|ブランド", "logo|branding|marca", "logo|branding|marque", "logo|branding|marke", "logo|branding|marchio", "로고|브랜딩|브랜드", "логотип|брендинг|бренд", "logo|branding|merk"],
    ["jogo|app|produto digital", "game|gaming|app|application|digital product", "ゲーム|アプリ|アプリケーション|デジタル製品", "juego|app|aplicación|producto digital", "jeu|app|application|produit numérique", "spiel|app|anwendung|digitales produkt", "gioco|app|applicazione|prodotto digitale", "게임|앱|애플리케이션|디지털 제품", "игра|приложение|цифровой продукт", "spel|app|applicatie|digitaal product"],
    ["mapa", "map|cartography", "地図|地図作成", "mapa|cartografía", "carte|cartographie", "karte|kartografie", "mappa|cartografia", "지도|지도 제작", "карта|картография", "kaart|cartografie"],
    ["japao|japonesa", "japan|japanese|tokyo|kyoto", "日本|東京|京都", "japón|japonés|tokio|kioto", "japon|japonais|tokyo|kyoto", "japan|japanisch|tokio|kyoto", "giappone|giapponese|tokyo|kyoto", "일본|도쿄|교토", "япония|японский|токио|киото", "japan|japans|tokio|kyoto"],
    ["brasil|brasileiro", "brazil|brazilian|rio|amazon", "ブラジル|リオ|アマゾン", "brasil|brasileño|río|amazonas", "brésil|brésilien|rio|amazonie", "brasilien|brasilianisch|rio|amazonas", "brasile|brasiliano|rio|amazzonia", "브라질|리우|아마존", "бразилия|бразильский|рио|амазония", "brazilië|braziliaans|rio|amazone"]
  ];

  const aliases = Object.fromEntries(languages.map((language) => [language, {}]));
  rows.forEach(([canonical, ...columns]) => {
    const canonicalTerms = canonical.split("|");
    columns.forEach((column, index) => {
      column.split("|").forEach((term) => { aliases[languages[index]][term] = canonicalTerms; });
    });
  });
  window.VIBEPALETTE_SEARCH_ALIASES = aliases;
})();

export default function SpecialCharactersPage() {
  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Special Characters & International Languages</h1>
        
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            This page demonstrates the rendering of special characters, symbols, and text in various languages.
          </p>
          
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Special Characters & Symbols</h2>
            
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Punctuation & Typography</h3>
              <p className="text-lg leading-relaxed">
                Quotation marks: "double" and 'single' and «French» and „German" and 「Japanese」<br/>
                Dashes: — em dash, – en dash, - hyphen<br/>
                Ellipsis: … (ellipsis) vs ... (three dots)<br/>
                Apostrophes: it's, don't, 'tis, 'twas<br/>
                Brackets: (parentheses) [square] {'{'}curly{'}'} &lt;angle&gt;
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Mathematical Symbols</h3>
              <p className="text-lg leading-relaxed">
                Operators: + − × ÷ ± ∓ = ≠ ≈ ≤ ≥ <br/>
                Greek letters: α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ τ υ φ χ ψ ω<br/>
                Greek uppercase: Α Β Γ Δ Ε Ζ Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ Σ Τ Υ Φ Χ Ψ Ω<br/>
                Calculus: ∫ ∑ ∏ ∂ ∇ ∞ √ ∝ ∠ °<br/>
                Sets: ∈ ∉ ⊂ ⊃ ∪ ∩ ∅ ℕ ℤ ℚ ℝ ℂ
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Currency Symbols</h3>
              <p className="text-lg leading-relaxed">
                $ USD • € EUR • £ GBP • ¥ JPY • ₹ INR • ₽ RUB • ₩ KRW • ₪ ILS • ₦ NGN • ₨ PKR • ₫ VND • ₭ LAK • ₮ MNT • ₱ PHP • ₲ PYG • ₴ UAH • ₵ GHS • ₸ KZT • ₺ TRY • ₼ AZN • ₽ RUB • ₾ GEL • ₿ BTC
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Other Special Characters</h3>
              <p className="text-lg leading-relaxed">
                Copyright: © ® ™ ℠<br/>
                Arrows: ← → ↑ ↓ ↔ ↕ ⇐ ⇒ ⇑ ⇓ ⇔ ⇕<br/>
                Stars: ★ ☆ ✦ ✧ ✩ ✪ ✫ ✬ ✭ ✮ ✯ ✰<br/>
                Checkmarks: ✓ ✔ ✗ ✘<br/>
                Hearts: ♥ ♡ ❤ 💙 💚 💛 💜 🧡<br/>
                Music: ♪ ♫ ♬ ♭ ♮ ♯<br/>
                Chess: ♔ ♕ ♖ ♗ ♘ ♙ ♚ ♛ ♜ ♝ ♞ ♟
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">European Languages with Accents</h2>
            
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">French</h3>
              <p className="text-lg leading-relaxed">
                À à, Â â, Æ æ, Ç ç, È è, É é, Ê ê, Ë ë, Î î, Ï ï, Ô ô, Œ œ, Ù ù, Û û, Ü ü, Ý ý, Ÿ ÿ<br/>
                <em>Example:</em> "C'est l'été à Paris. J'ai mangé une crème brûlée délicieuse."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Spanish</h3>
              <p className="text-lg leading-relaxed">
                Á á, É é, Í í, Ñ ñ, Ó ó, Ú ú, Ü ü<br/>
                <em>Example:</em> "El niño comió piña en el año. ¿Cómo está usted?"
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">German</h3>
              <p className="text-lg leading-relaxed">
                Ä ä, Ö ö, Ü ü, ß<br/>
                <em>Example:</em> "Grüße aus München! Der Käse schmeckt großartig."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Portuguese</h3>
              <p className="text-lg leading-relaxed">
                Á á, Â â, Ã ã, À à, Ç ç, É é, Ê ê, Í í, Ó ó, Ô ô, Õ õ, Ú ú<br/>
                <em>Example:</em> "Não é fácil aprender português. Ação e coração são palavras importantes."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Italian</h3>
              <p className="text-lg leading-relaxed">
                À à, È è, É é, Ì ì, Î î, Ò ò, Ó ó, Ù ù<br/>
                <em>Example:</em> "Caffè, perché, già, più, così, è, città"
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Scandinavian Languages</h3>
              <p className="text-lg leading-relaxed">
                Danish/Norwegian: Æ æ, Ø ø, Å å<br/>
                Swedish: Å å, Ä ä, Ö ö<br/>
                <em>Examples:</em> "København" (Danish), "Göteborg" (Swedish), "Ålesund" (Norwegian)
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Czech & Slovak</h3>
              <p className="text-lg leading-relaxed">
                Á á, Č č, Ď ď, É é, Ě ě, Í í, Ň ň, Ó ó, Ř ř, Š š, Ť ť, Ú ú, Ů ů, Ý ý, Ž ž<br/>
                <em>Example:</em> "Strč prst skrz krk" (Czech tongue twister)
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Polish</h3>
              <p className="text-lg leading-relaxed">
                Ą ą, Ć ć, Ę ę, Ł ł, Ń ń, Ó ó, Ś ś, Ź ź, Ż ż<br/>
                <em>Example:</em> "Zażółć gęślą jaźń" (Polish pangram)
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Non-Latin Scripts</h2>
            
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Chinese (Simplified)</h3>
              <p className="text-lg leading-relaxed" style={{ fontFamily: 'sans-serif' }}>
                你好，世界！这是中文简体字。我喜欢学习编程和语言。<br/>
                <em>Translation:</em> "Hello, world! This is Simplified Chinese. I like learning programming and languages."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Chinese (Traditional)</h3>
              <p className="text-lg leading-relaxed" style={{ fontFamily: 'sans-serif' }}>
                你好，世界！這是繁體中文。我喜歡學習程式設計和語言。<br/>
                <em>Translation:</em> "Hello, world! This is Traditional Chinese. I like learning programming and languages."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Japanese</h3>
              <p className="text-lg leading-relaxed" style={{ fontFamily: 'sans-serif' }}>
                こんにちは、世界！これは日本語です。ひらがな、カタカナ、漢字を表示しています。<br/>
                <em>Hiragana:</em> あいうえお かきくけこ さしすせそ<br/>
                <em>Katakana:</em> アイウエオ カキクケコ サシスセソ<br/>
                <em>Kanji:</em> 日本語 漢字 東京 大阪<br/>
                <em>Translation:</em> "Hello, world! This is Japanese. Displaying hiragana, katakana, and kanji."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Korean</h3>
              <p className="text-lg leading-relaxed" style={{ fontFamily: 'sans-serif' }}>
                안녕하세요, 세계! 이것은 한국어입니다. 한글은 아름다운 문자입니다.<br/>
                <em>Translation:</em> "Hello, world! This is Korean. Hangeul is a beautiful script."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Arabic</h3>
              <p className="text-lg leading-relaxed" dir="rtl" style={{ fontFamily: 'sans-serif', textAlign: 'right' }}>
                مرحبا بالعالم! هذه هي اللغة العربية. أهلاً وسهلاً.<br/>
                <em dir="ltr" style={{ textAlign: 'left' }}>Translation:</em> "Hello, world! This is Arabic. Welcome."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Hebrew</h3>
              <p className="text-lg leading-relaxed" dir="rtl" style={{ fontFamily: 'sans-serif', textAlign: 'right' }}>
                שלום עולם! זו עברית. בוקר טוב.<br/>
                <em dir="ltr" style={{ textAlign: 'left' }}>Translation:</em> "Hello, world! This is Hebrew. Good morning."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Russian (Cyrillic)</h3>
              <p className="text-lg leading-relaxed">
                Привет, мир! Это русский язык. Кириллица используется во многих языках.<br/>
                <em>Alphabet:</em> А Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я<br/>
                <em>Lowercase:</em> а б в г д е ё ж з и й к л м н о п р с т у ф х ц ч ш щ ъ ы ь э ю я<br/>
                <em>Translation:</em> "Hello, world! This is Russian. Cyrillic is used in many languages."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Greek</h3>
              <p className="text-lg leading-relaxed">
                Γεια σας, κόσμε! Αυτή είναι η ελληνική γλώσσα.<br/>
                <em>Uppercase:</em> Α Β Γ Δ Ε Ζ Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ Σ Τ Υ Φ Χ Ψ Ω<br/>
                <em>Lowercase:</em> α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ τ υ φ χ ψ ω<br/>
                <em>Translation:</em> "Hello, world! This is the Greek language."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Hindi (Devanagari)</h3>
              <p className="text-lg leading-relaxed" style={{ fontFamily: 'sans-serif' }}>
                नमस्ते दुनिया! यह हिंदी है।<br/>
                <em>Translation:</em> "Hello, world! This is Hindi."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Thai</h3>
              <p className="text-lg leading-relaxed" style={{ fontFamily: 'sans-serif' }}>
                สวัสดีชาวโลก! นี่คือภาษาไทย<br/>
                <em>Translation:</em> "Hello, world! This is Thai."
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Vietnamese</h3>
              <p className="text-lg leading-relaxed">
                Chào thế giới! Đây là tiếng Việt. Tiếng Việt có nhiều dấu thanh: à á ả ã ạ, è é ẻ ẽ ẹ, ì í ỉ ĩ ị, ò ó ỏ õ ọ, ù ú ủ ũ ụ, ỳ ý ỷ ỹ ỵ.<br/>
                <em>Translation:</em> "Hello, world! This is Vietnamese. Vietnamese has many tone marks."
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Emojis & Unicode</h2>
            
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Common Emojis</h3>
              <p className="text-2xl leading-relaxed">
                😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😗 😙 😚 😋 😛 😝 😜 🤪 🤨 🧐 🤓 😎 🤩 🥳 😏 😒 😞 😔 😟 😕 🙁 ☹️ 😣 😖 😫 😩 🥺 😢 😭 😤 😠 😡 🤬 🤯 😳 🥵 🥶 😱 😨 😰 😥 😓 🤗 🤔 🤭 🤫 🤥 😶 😐 😑 😬 🙄 😯 😦 😧 😮 😲 🥱 😴 🤤 😪 😵 🤐 🥴 🤢 🤮 🤧 😷 🤒 🤕 🤑 🤠 😈 👿 👹 👺 🤡 💩 👻 💀 ☠️ 👽 👾 🤖 🎃 😺 😸 😹 😻 😼 😽 🙀 😿 😾
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Flags & Symbols</h3>
              <p className="text-2xl leading-relaxed">
                🚩 🏳️ 🏴 🏁 🏳️‍🌈 🏳️‍⚧️ 🇺🇸 🇬🇧 🇨🇦 🇫🇷 🇩🇪 🇯🇵 🇨🇳 🇰🇷 🇮🇳 🇧🇷 🇷🇺 🇪🇸 🇮🇹 🇦🇺 🇲🇽
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Mixed Content Examples</h2>
            
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Multilingual Sentence</h3>
              <p className="text-lg leading-relaxed">
                Hello (English) • Bonjour (French) • Hola (Spanish) • Guten Tag (German) • Ciao (Italian) • 
                你好 (Chinese) • こんにちは (Japanese) • 안녕하세요 (Korean) • مرحبا (Arabic) • 
                Привет (Russian) • Γεια σας (Greek) • नमस्ते (Hindi)
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold mb-3">Numbers in Different Formats</h3>
              <p className="text-lg leading-relaxed">
                Western: 1,234,567.89<br/>
                European: 1.234.567,89<br/>
                Indian: 12,34,567.89<br/>
                Arabic-Indic: ١٢٣٤٥٦٧٨٩<br/>
                Roman: I, II, III, IV, V, X, L, C, D, M
              </p>
            </div>
          </section>

          <div className="mt-8">
            <a 
              href="/" 
              className="inline-block bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


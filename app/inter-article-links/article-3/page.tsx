export default function Article3() {
  return (
    <div className="font-sans max-w-4xl mx-auto p-5 leading-relaxed text-gray-800 dark:text-gray-200">
      <div className="mb-5">
        <a href="/" className="text-green-500 dark:text-green-400 hover:underline">← Back to Home</a>
      </div>
      
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 border-b-4 border-green-500 pb-2 mb-8">
        Article 3: JavaScript Basics
      </h1>
      
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-5">
        <strong className="block mb-2">Navigate to other articles:</strong>
        <div className="space-x-2">
          <a 
            href="/inter-article-links/article-1" 
            className="inline-block px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
          >
            Article 1: Web Development Intro
          </a>
          <a 
            href="/inter-article-links/article-2" 
            className="inline-block px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
          >
            Article 2: CSS Fundamentals
          </a>
        </div>
      </div>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">What is JavaScript?</h2>
      <p className="mb-4">
        JavaScript is a high-level, interpreted programming language that is one of the core technologies of the World Wide Web. It enables interactive web pages and is an essential part of web applications.
      </p>
      
      <div className="bg-yellow-50 dark:bg-yellow-900/30 border-l-4 border-yellow-400 p-4 my-4">
        <strong>Note:</strong> Despite its name, JavaScript is not related to Java. The name was chosen for marketing reasons when JavaScript was first released.
      </div>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">JavaScript Variables</h2>
      <p className="mb-4">Variables in JavaScript can be declared using three keywords:</p>
      
      <div className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded p-4 my-4 font-mono text-sm">
        // Using var (function-scoped, can be redeclared)
        <br />
        var name = &quot;John&quot;;
        <br />
        <br />
        // Using let (block-scoped, cannot be redeclared)
        <br />
        let age = 25;
        <br />
        <br />
        // Using const (block-scoped, cannot be reassigned)
        <br />
        const PI = 3.14159;
      </div>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">Data Types</h2>
      <p className="mb-4">JavaScript has several primitive data types:</p>
      
      <ul className="mb-6 space-y-2">
        <li><strong>String:</strong> Text data (e.g., &quot;Hello World&quot;)</li>
        <li><strong>Number:</strong> Numeric data (e.g., 42, 3.14)</li>
        <li><strong>Boolean:</strong> True or false values</li>
        <li><strong>Undefined:</strong> Variable declared but not assigned</li>
        <li><strong>Null:</strong> Intentional absence of value</li>
        <li><strong>Symbol:</strong> Unique identifier (ES6+)</li>
      </ul>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">Functions</h2>
      <p className="mb-4">Functions are reusable blocks of code. Here are different ways to create functions:</p>
      
      <div className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded p-4 my-4 font-mono text-sm">
        // Function declaration
        <br />
        function greet(name) {'{'}
        <br />
        &nbsp;&nbsp;return &quot;Hello, &quot; + name + &quot;!&quot;;
        <br />
        {'}'}
        <br />
        <br />
        // Function expression
        <br />
        const greetArrow = (name) =&gt; {'{'}
        <br />
        &nbsp;&nbsp;return `Hello, ${'{'}name{'}'}!`;
        <br />
        {'}'};
        <br />
        <br />
        // Arrow function (shorthand)
        <br />
        const greetShort = name =&gt; `Hello, ${'{'}name{'}'}!`;
      </div>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">DOM Manipulation</h2>
      <p className="mb-4">JavaScript can interact with HTML elements through the Document Object Model (DOM):</p>
      
      <div className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded p-4 my-4 font-mono text-sm">
        // Select elements
        <br />
        const element = document.getElementById(&apos;myId&apos;);
        <br />
        const elements = document.querySelectorAll(&apos;.myClass&apos;);
        <br />
        <br />
        // Modify content
        <br />
        element.textContent = &quot;New text&quot;;
        <br />
        element.innerHTML = &quot;&lt;strong&gt;Bold text&lt;/strong&gt;&quot;;
        <br />
        <br />
        // Add event listeners
        <br />
        element.addEventListener(&apos;click&apos;, function() {'{'}
        <br />
        &nbsp;&nbsp;alert(&apos;Button clicked!&apos;);
        <br />
        {'}'});
      </div>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">Modern JavaScript Features</h2>
      <p className="mb-4">ES6+ introduced many useful features:</p>
      
      <ul className="mb-6 space-y-2">
        <li><strong>Template Literals:</strong> String interpolation with backticks</li>
        <li><strong>Destructuring:</strong> Extract values from objects/arrays</li>
        <li><strong>Spread Operator:</strong> Expand arrays/objects</li>
        <li><strong>Promises:</strong> Handle asynchronous operations</li>
        <li><strong>Modules:</strong> Organize code into reusable pieces</li>
      </ul>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">Best Practices</h2>
      <p className="mb-4">When writing JavaScript, follow these guidelines:</p>
      
      <ol className="mb-6 space-y-2">
        <li>Use meaningful variable and function names</li>
        <li>Keep functions small and focused</li>
        <li>Handle errors appropriately</li>
        <li>Use modern ES6+ features when possible</li>
        <li>Write clean, readable code</li>
      </ol>
      
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
        <strong className="block mb-2">Continue reading:</strong>
        <div className="space-x-2">
          <a 
            href="/inter-article-links/article-2" 
            className="inline-block px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
          >
            ← Previous: CSS Fundamentals
          </a>
          <a 
            href="/inter-article-links/article-1" 
            className="inline-block px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
          >
            Back to: Web Development Intro
          </a>
        </div>
      </div>
    </div>
  );
}

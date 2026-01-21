export default function Article2() {
  return (
    <div className="font-sans max-w-4xl mx-auto p-5 leading-relaxed text-gray-800 dark:text-gray-200">
      <div className="mb-5">
        <a href="/" className="text-red-500 dark:text-red-400 hover:underline">← Back to Home</a>
      </div>
      
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 border-b-4 border-red-500 pb-2 mb-8">
        Article 2: CSS Fundamentals
      </h1>
      
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-5">
        <strong className="block mb-2">Navigate to other articles:</strong>
        <div className="space-x-2">
          <a 
            href="/inter-article-links/article-1" 
            className="inline-block px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Article 1: Web Development Intro
          </a>
          <a 
            href="/inter-article-links/article-3" 
            className="inline-block px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Article 3: JavaScript Basics
          </a>
        </div>
      </div>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">What is CSS?</h2>
      <p className="mb-4">
        Cascading Style Sheets (CSS) is a stylesheet language used to describe the presentation of a document written in HTML. CSS describes how elements should be rendered on screen, on paper, in speech, or on other media.
      </p>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">CSS Syntax</h2>
      <p className="mb-4">CSS consists of selectors and declaration blocks. Here&apos;s the basic syntax:</p>
      
      <div className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded p-4 my-4 font-mono text-sm">
        selector {'{'}
        <br />
        &nbsp;&nbsp;property: value;
        <br />
        &nbsp;&nbsp;property: value;
        <br />
        {'}'}
      </div>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">Types of CSS Selectors</h2>
      <p className="mb-4">CSS offers various ways to select elements:</p>
      
      <ul className="mb-6 space-y-2">
        <li>
          <strong>Element Selector:</strong> Selects elements by their tag name (e.g., <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">p</code>, <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">h1</code>)
        </li>
        <li>
          <strong>Class Selector:</strong> Selects elements with a specific class (e.g., <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">.my-class</code>)
        </li>
        <li>
          <strong>ID Selector:</strong> Selects elements with a specific ID (e.g., <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">#my-id</code>)
        </li>
        <li>
          <strong>Attribute Selector:</strong> Selects elements based on attributes (e.g., <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">[type=&quot;text&quot;]</code>)
        </li>
      </ul>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">Common CSS Properties</h2>
      <p className="mb-4">Here are some essential CSS properties every developer should know:</p>
      
      <div className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded p-4 my-4 font-mono text-sm">
        {/* Text styling */}
        color: #333;
        <br />
        font-size: 16px;
        <br />
        font-family: Arial, sans-serif;
        <br />
        text-align: center;
        <br />
        <br />
        {/* Box model */}
        width: 300px;
        <br />
        height: 200px;
        <br />
        margin: 10px;
        <br />
        padding: 15px;
        <br />
        border: 1px solid #ccc;
        <br />
        <br />
        {/* Layout */}
        display: block;
        <br />
        position: relative;
        <br />
        float: left;
      </div>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">CSS Box Model</h2>
      <p className="mb-4">The CSS box model describes how elements are rendered. Each element is considered a box with four areas:</p>
      
      <ol className="mb-6 space-y-2">
        <li><strong>Content:</strong> The actual content of the element</li>
        <li><strong>Padding:</strong> Space between content and border</li>
        <li><strong>Border:</strong> A line around the padding</li>
        <li><strong>Margin:</strong> Space outside the border</li>
      </ol>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">Responsive Design</h2>
      <p className="mb-4">Modern CSS includes features for responsive design, allowing websites to adapt to different screen sizes. Media queries are essential for this:</p>
      
      <div className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded p-4 my-4 font-mono text-sm">
        @media (max-width: 768px) {'{'}
        <br />
        &nbsp;&nbsp;.container {'{'}
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;width: 100%;
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;padding: 10px;
        <br />
        &nbsp;&nbsp;{'}'}
        <br />
        {'}'}
      </div>
      
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
        <strong className="block mb-2">Continue reading:</strong>
        <div className="space-x-2">
          <a 
            href="/inter-article-links/article-1" 
            className="inline-block px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            ← Previous: Web Development Intro
          </a>
          <a 
            href="/inter-article-links/article-3" 
            className="inline-block px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Next: JavaScript Basics →
          </a>
        </div>
      </div>
    </div>
  );
}

export default function PlainTextPage() {
  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Plain Text/HTML Content</h1>
        
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <h2>Welcome to Plain Text Content</h2>
          <p>
            This is a simple page demonstrating plain text and HTML content. 
            Here you can see various HTML elements in action.
          </p>
          
          <h3>Text Formatting Examples</h3>
          <p>
            This paragraph contains <strong>bold text</strong>, <em>italic text</em>, 
            and <u>underlined text</u>. You can also use <code>inline code</code> 
            for technical terms.
          </p>
          
          <h3>Lists</h3>
          <h4>Unordered List:</h4>
          <ul>
            <li>First item</li>
            <li>Second item</li>
            <li>Third item</li>
          </ul>
          
          <h4>Ordered List:</h4>
          <ol>
            <li>Step one</li>
            <li>Step two</li>
            <li>Step three</li>
          </ol>
          
          <h3>Code Block</h3>
          <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>{`function greet(name) {
  return "Hello, " + name + "!";
}

console.log(greet("World"));`}</code>
          </pre>
          
          <h3>Table Example</h3>
          <table className="border-collapse border border-gray-300 dark:border-gray-600 w-full">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-800">
                <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Name</th>
                <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Type</th>
                <th className="border border-gray-300 dark:border-gray-600 p-2 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 dark:border-gray-600 p-2">HTML</td>
                <td className="border border-gray-300 dark:border-gray-600 p-2">Markup</td>
                <td className="border border-gray-300 dark:border-gray-600 p-2">HyperText Markup Language</td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-gray-600 p-2">CSS</td>
                <td className="border border-gray-300 dark:border-gray-600 p-2">Styling</td>
                <td className="border border-gray-300 dark:border-gray-600 p-2">Cascading Style Sheets</td>
              </tr>
              <tr>
                <td className="border border-gray-300 dark:border-gray-600 p-2">JS</td>
                <td className="border border-gray-300 dark:border-gray-600 p-2">Programming</td>
                <td className="border border-gray-300 dark:border-gray-600 p-2">JavaScript</td>
              </tr>
            </tbody>
          </table>
          
          <h3>Blockquote</h3>
          <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 dark:text-gray-400">
            "The best way to predict the future is to create it."
            <footer className="text-sm mt-2">— Peter Drucker</footer>
          </blockquote>
          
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

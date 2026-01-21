export default function Article1() {
  return (
    <div className="font-sans max-w-4xl mx-auto p-5 leading-relaxed text-gray-800 dark:text-gray-200">
      <div className="mb-5">
        <a href="/" className="text-blue-500 dark:text-blue-400 hover:underline">← Back to Home</a>
      </div>
      
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 border-b-4 border-blue-500 pb-2 mb-8">
        Article 1: Introduction to Web Development
      </h1>
      
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-5">
        <strong className="block mb-2">Navigate to other articles:</strong>
        <div className="space-x-2">
          <a 
            href="/inter-article-links/article-2" 
            className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Article 2: CSS Fundamentals
          </a>
          <a 
            href="/inter-article-links/article-3" 
            className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Article 3: JavaScript Basics
          </a>
        </div>
      </div>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">What is Web Development?</h2>
      <p className="mb-4">
        Web development is the process of building and maintaining websites. It encompasses everything from creating simple static pages to complex web applications. Web development can be divided into two main categories:
      </p>
      
      <ul className="mb-6 space-y-2">
        <li>
          <strong>Frontend Development:</strong> The part of a website that users interact with directly. This includes everything users see, from colors and fonts to dropdown menus and sliders.
        </li>
        <li>
          <strong>Backend Development:</strong> The server-side of a website that users don&apos;t see. It&apos;s responsible for storing and organizing data, and ensuring everything on the client-side actually works.
        </li>
      </ul>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">Essential Technologies</h2>
      <p className="mb-4">Every web developer should be familiar with these core technologies:</p>
      
      <ol className="mb-6 space-y-2">
        <li>
          <strong>HTML (HyperText Markup Language):</strong> The standard markup language for creating web pages. It provides the structure of a webpage.
        </li>
        <li>
          <strong>CSS (Cascading Style Sheets):</strong> Used to style and layout web pages. It controls the visual appearance of HTML elements.
        </li>
        <li>
          <strong>JavaScript:</strong> A programming language that enables interactive web pages. It&apos;s essential for modern web development.
        </li>
      </ol>
      
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-8 mb-4">Getting Started</h2>
      <p className="mb-4">
        If you&apos;re new to web development, start by learning HTML basics. Once you understand how to structure content, move on to CSS to learn how to style your pages. Finally, add interactivity with JavaScript.
      </p>
      
      <p className="mb-6">
        Remember, web development is a constantly evolving field. New frameworks, libraries, and tools are released regularly, so continuous learning is essential for success.
      </p>
      
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
        <strong className="block mb-2">Continue reading:</strong>
        <a 
          href="/inter-article-links/article-2" 
          className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Next: CSS Fundamentals →
        </a>
      </div>
    </div>
  );
}

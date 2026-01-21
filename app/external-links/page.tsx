export default function ExternalLinksPage() {
  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">External Links</h1>
        
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <h2>Links to External Sources</h2>
          <p>
            This page contains links to external sources for testing purposes.
            Click on any of the links below to visit external websites.
          </p>
          
          <h3>External Links</h3>
          <div className="space-y-4 mt-6">
            <div className="p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:border-blue-300 transition-colors">
              <a 
                href="https://example.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline font-semibold text-lg"
              >
                Example.com
              </a>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
                Visit example.com - a domain used for illustrative examples in documentation
              </p>
            </div>
            
            <div className="p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:border-blue-300 transition-colors">
              <a 
                href="https://example.org" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline font-semibold text-lg"
              >
                Example.org
              </a>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
                Visit example.com - another domain used for illustrative examples in documentation
              </p>
            </div>

            <div className="p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:border-blue-300 transition-colors">
              <a 
                href="https://example.invalid" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline font-semibold text-lg"
              >
                Example.invalid
              </a>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
                Invalid links should still be preserved.
              </p>
            </div>
          </div>
          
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



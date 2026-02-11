import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold text-center sm:text-left">
          EK Source Mocks Site
        </h1>
        
        <div className="text-lg">
          <p className="mb-6">Links to different types of content:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            <Link 
              href="/plain-text" 
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 hover:border-blue-300"
            >
              <h3 className="font-semibold text-lg mb-2">Plain old text/html</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Basic HTML content with text formatting, lists, tables, and code examples</p>
            </Link>
            
            <Link 
              href="/text-with-image" 
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 hover:border-blue-300"
            >
              <h3 className="font-semibold text-lg mb-2">Text with embedded image</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Content combining text and images with various layout options</p>
            </Link>
            
            <Link 
              href="/standalone-image" 
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 hover:border-blue-300"
            >
              <h3 className="font-semibold text-lg mb-2">Stand-alone image</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Image galleries, hero images, and visual content showcases</p>
            </Link>
            
            <Link 
              href="/pdf" 
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 hover:border-blue-300"
            >
              <h3 className="font-semibold text-lg mb-2">PDF</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">PDF document viewer with viewing controls and document management</p>
            </Link>
            
            <Link 
              href="/inter-article-links/article-1" 
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 hover:border-blue-300"
            >
              <h3 className="font-semibold text-lg mb-2">Testing inter-article links</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Three interconnected pages demonstrating cross-linking functionality</p>
            </Link>
            
            <Link 
              href="/external-links" 
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 hover:border-blue-300"
            >
              <h3 className="font-semibold text-lg mb-2">External Links</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Page containing links to external sources like example.com</p>
            </Link>
            
            <Link 
              href="/anchor-links" 
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 hover:border-blue-300"
            >
              <h3 className="font-semibold text-lg mb-2">Internal/Anchor Links</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Page demonstrating anchor links for navigation within the same page</p>
            </Link>
            
            <Link 
              href="/special-characters" 
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 hover:border-blue-300"
            >
              <h3 className="font-semibold text-lg mb-2">Special Characters & Languages</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Demonstration of special characters, symbols, and text in various international languages</p>
            </Link>

            <Link 
              href="/formatting-test" 
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 hover:border-blue-300"
            >
              <h3 className="font-semibold text-lg mb-2">Formatting & Components Test</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Validate headings, media, tables, and code blocks against design specifications</p>
            </Link>

            <Link 
              href="/dynamic-content" 
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 hover:border-blue-300"
            >
              <h3 className="font-semibold text-lg mb-2">Dynamic content</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Content that changes on every load—new title, paragraphs, list, and stats each time</p>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

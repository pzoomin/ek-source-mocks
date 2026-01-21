export default function PDFPage() {
  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">PDF Content</h1>
        
        <div className="prose prose-lg max-w-none mb-8 dark:prose-invert">
          <h2>PDF Document Viewer</h2>
          <p>
            This page demonstrates how PDF content can be integrated into web applications. 
            PDFs are commonly used for documents, reports, manuals, and other content that 
            needs to maintain consistent formatting across different platforms.
          </p>
        </div>
        
        {/* PDF Viewer Container */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="bg-gray-100 dark:bg-gray-800 px-4 py-3 border-b dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">pdf_for_demo.pdf</h3>
              <div className="flex space-x-2">
                <a 
                  href="/pdf_for_demo.pdf" 
                  download="pdf_for_demo.pdf"
                  className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 inline-block"
                >
                  Download
                </a>
                <button className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600">
                  Print
                </button>
              </div>
            </div>
          </div>
          
          {/* PDF Content */}
          <div className="bg-gray-50 dark:bg-gray-800 min-h-[600px]">
            <iframe
              src="/pdf_for_demo.pdf"
              className="w-full h-[600px] border-0"
              title="PDF Document Viewer"
            />
          </div>
        </div>
        
        {/* PDF Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4">PDF Features</h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Text search and highlighting
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Zoom in/out functionality
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Page navigation
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Download and print options
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Full-screen viewing
              </li>
            </ul>
          </div>
          
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4">Implementation Options</h3>
            <div className="space-y-3">
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-medium text-gray-800 dark:text-gray-200">PDF.js</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Mozilla's JavaScript PDF viewer</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-medium text-gray-800 dark:text-gray-200">React-PDF</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">React component for PDF rendering</p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-medium text-gray-800 dark:text-gray-200">PDF-lib</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Create and modify PDF documents</p>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <h4 className="font-medium text-gray-800 dark:text-gray-200">Iframe Embed</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Simple iframe with PDF source</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sample PDF List */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Available Documents</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center">
                <svg className="w-8 h-8 text-red-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="font-medium">User Manual.pdf</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">2.4 MB • Last updated 2 days ago</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                View
              </button>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center">
                <svg className="w-8 h-8 text-red-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="font-medium">Technical Specification.pdf</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">1.8 MB • Last updated 1 week ago</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                View
              </button>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center">
                <svg className="w-8 h-8 text-red-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="font-medium">API Documentation.pdf</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">3.2 MB • Last updated 3 days ago</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                View
              </button>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <a 
            href="/" 
            className="inline-block bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}

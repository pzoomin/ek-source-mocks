export default function AnchorLinksPage() {
  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Internal/Anchor Links</h1>
        
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <h2>Navigation Menu</h2>
          <p>
            Click on any of the links below to jump to different sections on this page:
          </p>
          
          <nav className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-8">
            <ul className="list-none space-y-2">
              <li>
                <a 
                  href="#introduction" 
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                >
                  Introduction
                </a>
              </li>
              <li>
                <a 
                  href="#features" 
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                >
                  Features
                </a>
              </li>
              <li>
                <a 
                  href="#getting-started" 
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                >
                  Getting Started
                </a>
              </li>
              <li>
                <a 
                  href="#examples" 
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                >
                  Examples
                </a>
              </li>
              <li>
                <a 
                  href="#advanced-topics" 
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                >
                  Advanced Topics
                </a>
              </li>
              <li>
                <a 
                  href="#conclusion" 
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                >
                  Conclusion
                </a>
              </li>
            </ul>
          </nav>
          
          <section id="introduction" className="scroll-mt-20">
            <h2 className="text-3xl font-bold mt-12 mb-4">Introduction</h2>
            <p>
              Anchor links (also known as internal links or fragment links) allow you to 
              navigate to specific sections within the same page. They use the hash symbol (#) 
              followed by an element's ID to create a direct link to that section.
            </p>
            <p>
              When clicked, anchor links smoothly scroll to the target section, making it 
              easy to navigate long documents and provide better user experience.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
              <a href="#navigation-menu" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline">
                ↑ Back to Navigation Menu
              </a>
            </p>
          </section>
          
          <section id="features" className="scroll-mt-20">
            <h2 className="text-3xl font-bold mt-12 mb-4">Features</h2>
            <p>
              Anchor links provide several useful features for web navigation:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Quick navigation to specific content sections</li>
              <li>Better organization of long-form content</li>
              <li>Shareable links to specific page sections</li>
              <li>Smooth scrolling behavior (with CSS support)</li>
              <li>Improved accessibility for screen readers</li>
            </ul>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
              <a href="#navigation-menu" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline">
                ↑ Back to Navigation Menu
              </a>
            </p>
          </section>
          
          <section id="getting-started" className="scroll-mt-20">
            <h2 className="text-3xl font-bold mt-12 mb-4">Getting Started</h2>
            <p>
              To create an anchor link, you need two things:
            </p>
            <ol className="list-decimal pl-6 space-y-2 mt-4">
              <li>
                An element with an <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">id</code> attribute
              </li>
              <li>
                A link with an <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">href</code> pointing to that ID (using #)
              </li>
            </ol>
            
            <h3 className="text-2xl font-semibold mt-6 mb-3">Example Code</h3>
            <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto mt-4">
              <code>{`<!-- Target element -->
<section id="my-section">
  <h2>My Section</h2>
</section>

<!-- Anchor link -->
<a href="#my-section">Jump to My Section</a>`}</code>
            </pre>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
              <a href="#navigation-menu" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline">
                ↑ Back to Navigation Menu
              </a>
            </p>
          </section>
          
          <section id="examples" className="scroll-mt-20">
            <h2 className="text-3xl font-bold mt-12 mb-4">Examples</h2>
            <p>
              Here are some common use cases for anchor links:
            </p>
            
            <div className="space-y-4 mt-4">
              <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Table of Contents</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Create a clickable table of contents at the top of long articles that links 
                  to each major section.
                </p>
              </div>
              
              <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">FAQ Sections</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Link directly to specific questions and answers in a frequently asked 
                  questions page.
                </p>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Documentation</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Help users quickly jump to relevant sections in technical documentation 
                  or API references.
                </p>
              </div>
            </div>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
              <a href="#navigation-menu" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline">
                ↑ Back to Navigation Menu
              </a>
            </p>
          </section>
          
          <section id="advanced-topics" className="scroll-mt-20">
            <h2 className="text-3xl font-bold mt-12 mb-4">Advanced Topics</h2>
            <p>
              For more advanced implementations, you can:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>
                Use <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">scroll-mt-*</code> CSS classes 
                to add offset for fixed headers
              </li>
              <li>
                Implement smooth scrolling with CSS <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">scroll-behavior: smooth</code>
              </li>
              <li>
                Add JavaScript event handlers to track which section is currently visible
              </li>
              <li>
                Create "back to top" buttons using anchor links to the page root
              </li>
            </ul>
            
            <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/30 border-l-4 border-yellow-400 rounded">
              <p className="text-sm">
                <strong>Tip:</strong> Notice that this page uses the <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">scroll-mt-20</code> 
                class on each section to account for any fixed navigation elements.
              </p>
            </div>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
              <a href="#navigation-menu" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline">
                ↑ Back to Navigation Menu
              </a>
            </p>
          </section>
          
          <section id="conclusion" className="scroll-mt-20">
            <h2 className="text-3xl font-bold mt-12 mb-4">Conclusion</h2>
            <p>
              Anchor links are a simple yet powerful way to improve navigation within your 
              web pages. They enhance user experience by allowing quick access to specific 
              content, especially in long-form articles and documentation.
            </p>
            <p className="mt-4">
              Remember to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Use descriptive IDs for your anchor targets</li>
              <li>Make anchor link text clear and descriptive</li>
              <li>Consider adding visual indicators for smooth scrolling</li>
              <li>Test anchor links across different browsers</li>
            </ul>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
              <a href="#navigation-menu" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline">
                ↑ Back to Navigation Menu
              </a>
            </p>
          </section>
          
          <div id="navigation-menu" className="scroll-mt-20"></div>
          
          <div className="mt-12 pt-8 border-t border-gray-300 dark:border-gray-600">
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


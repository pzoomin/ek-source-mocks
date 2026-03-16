import Image from "next/image";

export default function StandaloneImagePage() {
  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Stand-alone Images</h1>
        
        <div className="space-y-12">
          {/* Full-width hero image */}
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Hero Image</h2>
            <div className="relative w-full h-96 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
              <Image
                src="/SAAM-1967.6.4_2.jpg"
                alt="Art Gallery Piece"
                fill
                className="object-cover"
                priority
              />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Large hero image showcasing an art gallery piece
            </p>
          </div>
          
          {/* Image grid */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-center">Image Gallery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                  <Image
                    src="/vercel.svg"
                    alt="Vercel Logo"
                    width={120}
                    height={120}
                    className="opacity-80 dark:invert"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">Vercel Logo</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Clean deployment platform</p>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                  <Image
                    src="/file.svg"
                    alt="File Icon"
                    width={120}
                    height={120}
                    className="opacity-80 dark:invert"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">File Icon</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Document representation</p>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                  <Image
                    src="/SAAM-1967.6.4_2.jpg"
                    alt="Art Gallery Piece"
                    width={200}
                    height={200}
                    className="object-cover rounded-lg"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">Art Gallery Piece</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Contemporary artwork</p>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                  <Image
                    src="/window.svg"
                    alt="Window Icon"
                    width={120}
                    height={120}
                    className="opacity-80 dark:invert"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">Window Icon</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Application interface</p>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium">Gradient Circle</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">CSS-generated shape</p>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium">Gradient Square</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">CSS-generated rectangle</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Large featured image */}
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Featured Image</h2>
            <div className="relative w-full max-w-2xl mx-auto">
              <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                <Image
                  src="/SAAM-1967.6.4_2.jpg"
                  alt="Featured Art Gallery Piece"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Large featured image with 16:9 aspect ratio
            </p>
          </div>
          
          {/* Plain JPEG without conversion */}
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Plain JPEG (No Conversion)</h2>
            <div className="relative w-full max-w-2xl mx-auto">
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden p-4">
                <img
                  src="/NPG-NPG_2015_136.jpg"
                  alt="Plain JPEG image that does not get converted to WebP"
                  className="max-w-full h-auto rounded-lg mx-auto"
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              This image uses a regular HTML &lt;img&gt; tag, so it remains as JPEG and is not converted to WebP
            </p>
          </div>

          {/* Supported Content Types */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Supported Content Types</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-lg font-medium mb-3">Supported</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <code>image/png</code>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <code>image/jpeg</code> <span className="text-gray-500 dark:text-gray-400 text-sm">(includes .jpg)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <code>application/pdf</code>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-3">Not Supported</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <code>image/gif</code>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <code>image/webp</code>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <code>image/svg+xml</code>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <code>image/avif</code>
                  </li>
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800">
                  <img
                    src="/sample.png"
                    alt="PNG format sample"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">PNG — Supported</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Lossless compression with transparency</p>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800">
                  <img
                    src="/NPG-NPG_2015_136.jpg"
                    alt="JPEG format sample"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">JPEG — Supported</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Standard lossy compression format</p>
                </div>
              </div>
            </div>
            {/* Source of truth: https://salesforce-internal.slack.com/archives/C09J418P6UR/p1771841806854089?thread_ts=1771516030.226759&cid=C09J418P6UR */}
          </div>

          {/* Supported HTML Patterns */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Supported HTML Patterns</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-lg font-medium mb-3">Supported</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    Standard <code>&lt;img src=&quot;...&quot;&gt;</code> tags
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-3">Not Supported</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <code>data-src</code> (lazy-loaded images)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <code>srcset</code> attributes
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <code>&lt;picture&gt;</code> elements
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-4">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Supported pattern:</p>
              <pre className="text-sm font-mono text-gray-800 dark:text-gray-200">{`<img src="/path/to/image.png" alt="Description" />`}</pre>
            </div>
            {/* Source of truth: https://salesforce-internal.slack.com/archives/C09J418P6UR/p1771841806854089?thread_ts=1771516030.226759&cid=C09J418P6UR */}
          </div>
          
          {/* Image carousel placeholder */}
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Image Carousel</h2>
            <div className="relative w-full max-w-4xl mx-auto">
              <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                <div className="flex h-full">
                  <div className="w-1/3 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                    <Image
                      src="/file.svg"
                      alt="Carousel Image 1"
                      width={80}
                      height={80}
                      className="opacity-60 dark:invert"
                    />
                  </div>
                  <div className="w-1/3 bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                    <Image
                      src="/globe.svg"
                      alt="Carousel Image 2"
                      width={80}
                      height={80}
                      className="opacity-60 dark:invert"
                    />
                  </div>
                  <div className="w-1/3 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                    <Image
                      src="/window.svg"
                      alt="Carousel Image 3"
                      width={80}
                      height={80}
                      className="opacity-60 dark:invert"
                    />
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Multi-image carousel layout (static example)
            </p>
          </div>
        </div>
        
      </div>
    </div>
  );
}

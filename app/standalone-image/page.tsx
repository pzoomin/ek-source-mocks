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

          {/* Image Format Showcase */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-center">Supported Image Format Showcase</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 relative">
                  <Image
                    src="/sample.avif"
                    alt="AVIF format sample"
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">AVIF Format</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Modern format with excellent compression</p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 relative">
                  <Image
                    src="/sample.gif"
                    alt="GIF format sample"
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">GIF Format</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Supports animation and transparency</p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 relative">
                  <Image
                    src="/NPG-NPG_2015_136.jpg"
                    alt="JPEG format sample"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">JPEG Format</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Standard lossy compression format</p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 relative">
                  <Image
                    src="/sample.png"
                    alt="PNG format sample"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">PNG Format</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Lossless compression with transparency</p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 relative">
                  <Image
                    src="/globe.svg"
                    alt="SVG format sample"
                    fill
                    className="object-contain dark:invert"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">SVG Format</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Vector graphics, infinitely scalable</p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 relative">
                  <Image
                    src="/sample.webp"
                    alt="WebP format sample"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">WebP Format</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Google format with superior compression</p>
                </div>
              </div>
            </div>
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
        
        <div className="mt-12 text-center">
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

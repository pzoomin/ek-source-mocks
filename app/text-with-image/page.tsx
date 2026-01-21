import Image from "next/image";

export default function TextWithImagePage() {
  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Text with Embedded Image</h1>
        
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <h2>Combining Text and Images</h2>
          <p>
            This page demonstrates how text content can be enhanced with embedded images. 
            Images help illustrate concepts, provide visual context, and make content more engaging.
          </p>
          
          <h3>Image with Text Wrapping</h3>
          <div className="flex flex-col sm:flex-row gap-6 mb-8">
            <div className="sm:w-1/3">
              <Image
                src="/next.svg"
                alt="Next.js Logo"
                width={200}
                height={100}
                className="w-full h-auto dark:invert"
              />
            </div>
            <div className="sm:w-2/3">
              <p>
                Here we have an image of the Next.js logo alongside descriptive text. 
                The image is positioned to the left of the text content, creating a 
                nice visual balance. This layout works well for showcasing logos, 
                diagrams, or illustrations that complement the written content.
              </p>
              <p>
                The responsive design ensures that on smaller screens, the image 
                stacks above the text for better mobile viewing experience.
              </p>
            </div>
          </div>
          
          <h3>Centered Image with Caption</h3>
          <div className="text-center mb-8">
            <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              width={150}
              height={150}
              className="mx-auto mb-4 dark:invert"
            />
            <p className="text-sm text-gray-600 dark:text-gray-400 italic">
              The Vercel logo - a clean, modern design representing deployment and hosting services.
            </p>
          </div>
          
          <h3>Image Gallery Style</h3>
          <p>
            Sometimes you want to display multiple images in a grid layout. 
            This creates a visual gallery effect that's perfect for showcasing 
            multiple related images or creating visual breaks in long text content.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <Image
                src="/file.svg"
                alt="File Icon"
                width={80}
                height={80}
                className="mx-auto mb-2 dark:invert"
              />
              <p className="text-sm">File Icon</p>
            </div>
            <div className="text-center">
              <Image
                src="/globe.svg"
                alt="Globe Icon"
                width={80}
                height={80}
                className="mx-auto mb-2 dark:invert"
              />
              <p className="text-sm">Globe Icon</p>
            </div>
            <div className="text-center">
              <Image
                src="/window.svg"
                alt="Window Icon"
                width={80}
                height={80}
                className="mx-auto mb-2 dark:invert"
              />
              <p className="text-sm">Window Icon</p>
            </div>
          </div>
          
          <h3>Text with Background Image</h3>
          <div className="relative bg-gray-200 dark:bg-gray-700 p-8 rounded-lg mb-8">
            <div className="relative z-10">
              <h4 className="text-xl font-semibold mb-4">Overlay Text</h4>
              <p>
                This text is positioned over a background area. In a real implementation, 
                you might use a background image with proper contrast and readability considerations. 
                The key is ensuring text remains legible over any background.
              </p>
            </div>
          </div>
          
          <h3>Best Practices</h3>
          <ul>
            <li><strong>Alt text:</strong> Always provide meaningful alt text for accessibility</li>
            <li><strong>Responsive sizing:</strong> Use responsive images that work on all devices</li>
            <li><strong>Loading optimization:</strong> Consider lazy loading for images below the fold</li>
            <li><strong>File formats:</strong> Use appropriate formats (WebP, AVIF for modern browsers)</li>
            <li><strong>Compression:</strong> Optimize images for web delivery</li>
          </ul>
          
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

export default function StandaloneImagePage() {
  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Stand-alone Images</h1>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          This page demonstrates how different image formats and HTML patterns behave in the EK Rendering pipeline.
          Images are grouped by whether both their format and HTML pattern are supported.
        </p>

        <div className="space-y-16">

          {/* ── Section 1: Supported format + supported attributes ── */}
          {/* Source of truth: https://salesforce-internal.slack.com/archives/C09J418P6UR/p1771841806854089?thread_ts=1771516030.226759&cid=C09J418P6UR */}
          <section>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-3 h-3 rounded-full bg-green-500 flex-shrink-0"></span>
              <h2 className="text-2xl font-semibold">Section 1: Supported format &amp; supported attributes</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 ml-6">
              These images will be extracted by the pipeline. Format is <code>image/png</code> or{" "}
              <code>image/jpeg</code>, and the tag uses a plain <code>src</code> attribute.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {/* PNG + src */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-video bg-gray-50 dark:bg-gray-800 flex items-center justify-center p-4">
                  <img src="/sample.png" alt="Sample PNG image" className="max-w-full max-h-full object-contain" />
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">image/png</span>
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">src</span>
                  </div>
                  <pre className="text-xs font-mono bg-gray-100 dark:bg-gray-800 rounded p-2 overflow-x-auto whitespace-pre-wrap">{`<img src="/sample.png" alt="Sample PNG image" />`}</pre>
                </div>
              </div>

              {/* JPEG + src */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-video bg-gray-50 dark:bg-gray-800 flex items-center justify-center p-4">
                  <img src="/NPG-NPG_2015_136.jpg" alt="Portrait JPEG image" className="max-w-full max-h-full object-contain" />
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">image/jpeg</span>
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">src</span>
                  </div>
                  <pre className="text-xs font-mono bg-gray-100 dark:bg-gray-800 rounded p-2 overflow-x-auto whitespace-pre-wrap">{`<img src="/NPG-NPG_2015_136.jpg" alt="Portrait JPEG image" />`}</pre>
                </div>
              </div>

            </div>
          </section>

          {/* ── Section 2: Supported format + unsupported attributes ── */}
          {/* Source of truth: https://salesforce-internal.slack.com/archives/C09J418P6UR/p1771841806854089?thread_ts=1771516030.226759&cid=C09J418P6UR */}
          <section>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-3 h-3 rounded-full bg-amber-500 flex-shrink-0"></span>
              <h2 className="text-2xl font-semibold">Section 2: Supported format, unsupported attributes</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 ml-6">
              These images use supported formats (<code>image/png</code> or <code>image/jpeg</code>) but unsupported
              HTML patterns. The pipeline will not extract them.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* JPEG + srcset */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-video bg-gray-50 dark:bg-gray-800 flex items-center justify-center p-4">
                  <img
                    src="/NPG-NPG_2015_136.jpg"
                    srcSet="/NPG-NPG_2015_136.jpg 1x, /NPG-NPG_2015_136.jpg 2x"
                    alt="Portrait JPEG with srcset"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">image/jpeg</span>
                    <span className="text-xs font-mono bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 px-2 py-1 rounded">srcset ✗</span>
                  </div>
                  <pre className="text-xs font-mono bg-gray-100 dark:bg-gray-800 rounded p-2 overflow-x-auto whitespace-pre-wrap">{`<img src="/portrait.jpg"\n  srcset="/portrait.jpg 1x,\n          /portrait@2x.jpg 2x"\n  alt="..." />`}</pre>
                </div>
              </div>

              {/* PNG + data-src (lazy-load pattern) */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-video bg-gray-50 dark:bg-gray-800 flex items-center justify-center p-4">
                  <p className="text-xs text-center text-gray-400 dark:text-gray-600">
                    Not rendered<br />(no <code>src</code> attribute)
                  </p>
                </div>
                {/* Lazy-load pattern — not rendered by browser but present in DOM */}
                <img data-src="/sample.png" alt="Lazy-loaded PNG" />
                <div className="p-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">image/png</span>
                    <span className="text-xs font-mono bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 px-2 py-1 rounded">data-src ✗</span>
                  </div>
                  <pre className="text-xs font-mono bg-gray-100 dark:bg-gray-800 rounded p-2 overflow-x-auto whitespace-pre-wrap">{`<img data-src="/sample.png"\n  alt="Lazy-loaded PNG" />`}</pre>
                </div>
              </div>

              {/* JPEG inside <picture> */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-video bg-gray-50 dark:bg-gray-800 flex items-center justify-center p-4">
                  <picture>
                    <source srcSet="/NPG-NPG_2015_136.jpg" type="image/jpeg" />
                    <img src="/NPG-NPG_2015_136.jpg" alt="Portrait JPEG in picture element" className="max-w-full max-h-full object-contain" />
                  </picture>
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">image/jpeg</span>
                    <span className="text-xs font-mono bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 px-2 py-1 rounded">&lt;picture&gt; ✗</span>
                  </div>
                  <pre className="text-xs font-mono bg-gray-100 dark:bg-gray-800 rounded p-2 overflow-x-auto whitespace-pre-wrap">{`<picture>\n  <source srcset="/portrait.jpg"\n    type="image/jpeg" />\n  <img src="/portrait.jpg"\n    alt="..." />\n</picture>`}</pre>
                </div>
              </div>

            </div>
          </section>

          {/* ── Section 3: Unsupported formats ── */}
          {/* Source of truth: https://salesforce-internal.slack.com/archives/C09J418P6UR/p1771841806854089?thread_ts=1771516030.226759&cid=C09J418P6UR */}
          <section>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-3 h-3 rounded-full bg-red-500 flex-shrink-0"></span>
              <h2 className="text-2xl font-semibold">Section 3: Unsupported formats</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 ml-6">
              These images use formats not supported by the pipeline. They will not be extracted regardless of the HTML
              pattern used.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {/* GIF */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 flex items-center justify-center p-4">
                  <img src="/sample.gif" alt="Sample GIF image" className="max-w-full max-h-full object-contain" />
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-2 py-1 rounded">image/gif ✗</span>
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">src</span>
                  </div>
                  <pre className="text-xs font-mono bg-gray-100 dark:bg-gray-800 rounded p-2 overflow-x-auto whitespace-pre-wrap">{`<img src="/sample.gif" alt="..." />`}</pre>
                </div>
              </div>

              {/* WebP */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 flex items-center justify-center p-4">
                  <img src="/sample.webp" alt="Sample WebP image" className="max-w-full max-h-full object-contain" />
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-2 py-1 rounded">image/webp ✗</span>
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">src</span>
                  </div>
                  <pre className="text-xs font-mono bg-gray-100 dark:bg-gray-800 rounded p-2 overflow-x-auto whitespace-pre-wrap">{`<img src="/sample.webp" alt="..." />`}</pre>
                </div>
              </div>

              {/* SVG */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 flex items-center justify-center p-4">
                  <img src="/globe.svg" alt="Sample SVG image" className="max-w-full max-h-full object-contain dark:invert" />
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-2 py-1 rounded">image/svg+xml ✗</span>
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">src</span>
                  </div>
                  <pre className="text-xs font-mono bg-gray-100 dark:bg-gray-800 rounded p-2 overflow-x-auto whitespace-pre-wrap">{`<img src="/globe.svg" alt="..." />`}</pre>
                </div>
              </div>

              {/* AVIF */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square bg-gray-50 dark:bg-gray-800 flex items-center justify-center p-4">
                  <img src="/sample.avif" alt="Sample AVIF image" className="max-w-full max-h-full object-contain" />
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-2 py-1 rounded">image/avif ✗</span>
                    <span className="text-xs font-mono bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">src</span>
                  </div>
                  <pre className="text-xs font-mono bg-gray-100 dark:bg-gray-800 rounded p-2 overflow-x-auto whitespace-pre-wrap">{`<img src="/sample.avif" alt="..." />`}</pre>
                </div>
              </div>

            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

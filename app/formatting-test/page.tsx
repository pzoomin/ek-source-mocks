export default function FormattingTestPage() {
  return (
    <div className="font-sans min-h-screen p-8 pb-20 sm:p-20 bg-background text-foreground">
      <main className="mx-auto w-full max-w-3xl flex flex-col gap-10">
        <header>
          <h1 className="text-4xl font-normal mb-2">
            Formatting & Components Test Page
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-400">
            This page is used to validate headings, media, tables, and code blocks.
          </p>
        </header>

        {/* Headings (H1 - H6) */}
        <section className="space-y-4">
          <h2 className="text-2xl font-normal">Headings</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            All headings intentionally use regular font weight (no bold).
          </p>
          <div className="space-y-2">
            <h1 className="text-4xl font-normal">H1: Page Title Example</h1>
            <h2 className="text-3xl font-normal">H2: Section Title Example</h2>
            <h3 className="text-2xl font-normal">H3: Subsection Title Example</h3>
            <h4 className="text-xl font-normal">H4: Sub-heading Example</h4>
            <h5 className="text-lg font-normal">H5: Minor Heading Example</h5>
            <h6 className="text-base font-normal uppercase tracking-wide">
              H6: Label Heading Example
            </h6>
          </div>
        </section>

        {/* Media (Images & Videos) */}
        <section className="space-y-6">
          <h2 className="text-2xl font-normal">Media</h2>

          <div className="space-y-3">
            <h3 className="text-xl font-normal">Valid Image (full width)</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Image should expand to the full width of the text container while preserving aspect ratio.
            </p>
            <img
              src="/NPG-NPG_2015_136.jpg"
              alt="Valid test image"
              className="w-full h-auto rounded border border-gray-200 dark:border-gray-700 object-cover"
            />
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-normal">Broken Image Placeholder (smaller)</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              This uses an invalid source to trigger the broken state; the fallback/placeholder should
              render smaller than full width per design.
            </p>
            <div className="inline-block max-w-xs">
              <img
                src="/this-image-does-not-exist.jpg"
                alt="Broken image test"
                className="w-full h-auto rounded border border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 object-contain"
              />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-normal">Valid Video (full width)</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              The video element should take the full width of the text container.
            </p>
            <video
              className="w-full rounded border border-gray-200 dark:border-gray-700"
              controls
            >
              <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-normal">Broken Video Placeholder (smaller)</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              This uses an invalid source to simulate an error state. The placeholder container
              should be visually smaller than a standard full-width media element.
            </p>
            <div className="inline-block max-w-xs rounded border border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 p-4 text-center text-xs text-gray-500 dark:text-gray-400">
              <video className="w-full h-32 bg-gray-100 dark:bg-gray-700" controls>
                <source src="https://example.com/non-existent-video.mp4" />
              </video>
              <div className="mt-2">
                Video unavailable – fallback placeholder
              </div>
            </div>
          </div>
        </section>

        {/* Tables (SLDS-style test) */}
        <section className="space-y-4">
          <h2 className="text-2xl font-normal">Tables</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            The table below is wider than the text container to validate horizontal scrolling and
            top-aligned cell content.
          </p>

          <div className="overflow-x-auto slds-table_container">
            <table className="slds-table slds-table_cell-buffer slds-table_bordered min-w-[700px] text-sm border-collapse">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left align-top slds-cell-wrap">
                    Column A
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left align-top slds-cell-wrap">
                    Column B
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left align-top slds-cell-wrap">
                    Column C (Very Long Header Title To Force Overflow)
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left align-top slds-cell-wrap">
                    Column D
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 align-top slds-cell-wrap">
                    Short text
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 align-top slds-cell-wrap">
                    Multi-line content to test top alignment within the table cell.{" "}
                    <br />
                    Second line of text.
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 align-top slds-cell-wrap">
                    Long content that may wrap and cause the row height to grow.
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 align-top slds-cell-wrap">
                    123
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 align-top slds-cell-wrap">
                    Row 2, A
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 align-top slds-cell-wrap">
                    Row 2, B
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 align-top slds-cell-wrap">
                    Row 2, C
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 align-top slds-cell-wrap">
                    Row 2, D
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Extra-wide table with centered bulleted list */}
          <div className="overflow-x-auto slds-table_container mt-6">
            <table className="slds-table slds-table_cell-buffer slds-table_bordered min-w-[1200px] text-sm border-collapse">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left align-top slds-cell-wrap">
                    ID
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left align-top slds-cell-wrap">
                    Name
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left align-top slds-cell-wrap">
                    Description
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-center align-top slds-cell-wrap">
                    Centered Bulleted List
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left align-top slds-cell-wrap">
                    Extra Column 1
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left align-top slds-cell-wrap">
                    Extra Column 2
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-left align-top slds-cell-wrap">
                    Extra Column 3
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-6 align-top slds-cell-wrap">
                    001
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-6 align-top slds-cell-wrap">
                    Very Wide Row
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-6 align-top slds-cell-wrap">
                    This row is intentionally wide to test scrolling behavior and alignment of
                    complex cell content within an SLDS-style table.
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-6 align-top slds-cell-wrap text-center">
                    <ul className="list-disc list-inside inline-block text-left">
                      <li>First centered bullet item</li>
                      <li>Second centered bullet item</li>
                      <li>Third centered bullet item</li>
                    </ul>
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-6 align-top slds-cell-wrap">
                    Extra content 1
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-6 align-top slds-cell-wrap">
                    Extra content 2
                  </td>
                  <td className="border border-gray-200 dark:border-gray-700 px-3 py-6 align-top slds-cell-wrap">
                    <ul className="list-disc list-inside space-y-1">
                      <li>Detail item 1 for this very long bulleted list.</li>
                      <li>Detail item 2 describing additional properties.</li>
                      <li>Detail item 3 with further configuration notes.</li>
                      <li>Detail item 4 to increase overall row height.</li>
                      <li>Detail item 5 continuing the long description.</li>
                      <li>Detail item 6 with more explanation text.</li>
                      <li>Detail item 7 to keep stretching the table cell.</li>
                      <li>Detail item 8 providing extra contextual info.</li>
                      <li>Detail item 9 with another example bullet.</li>
                      <li>Detail item 10 extending the list further.</li>
                      <li>Detail item 11 focusing on layout behavior.</li>
                      <li>Detail item 12 helping make the table tall.</li>
                      <li>Detail item 13 used for scroll testing.</li>
                      <li>Detail item 14 to visually emphasize height.</li>
                      <li>Detail item 15 with even more placeholder text.</li>
                      <li>Detail item 16 for additional vertical space.</li>
                      <li>Detail item 17 in the extremely long list.</li>
                      <li>Detail item 18 contributing to overall height.</li>
                      <li>Detail item 19 verifying wrapping behavior.</li>
                      <li>Detail item 20 ensuring this column is very tall.</li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Code Blocks */}
        <section className="space-y-4">
          <h2 className="text-2xl font-normal">Code Blocks</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Code blocks below should span the full width of the text container and use the
            monospace font family.
          </p>

          <div className="w-full rounded border border-gray-200 dark:border-gray-700 bg-gray-900 text-gray-100 p-4 text-sm font-mono overflow-auto">
            <pre>
              <code>
{`// Example JavaScript function
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}

greet("World");`}
              </code>
            </pre>
          </div>

          <div className="w-full rounded border border-gray-200 dark:border-gray-700 bg-gray-900 text-gray-100 p-4 text-sm font-mono overflow-auto">
            <pre>
              <code>
{`# Example Python snippet
def add(a, b):
    return a + b

result = add(2, 3)
print("Result:", result)`}
              </code>
            </pre>
          </div>
        </section>
      </main>
    </div>
  );
}



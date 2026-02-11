import Link from "next/link";

export const dynamic = "force-dynamic";

const ADJECTIVES = [
  "Swift",
  "Curious",
  "Bold",
  "Quiet",
  "Vivid",
  "Gentle",
  "Fierce",
  "Calm",
  "Bright",
  "Mysterious",
];

const NOUNS = [
  "Horizon",
  "Moment",
  "Echo",
  "Canvas",
  "Journey",
  "Whisper",
  "Pulse",
  "Reflection",
  "Spark",
  "Silence",
];

const SENTENCE_STARTERS = [
  "The system recorded",
  "Analysis suggests",
  "Recent data indicates",
  "Observations show",
  "Measurements reveal",
  "The sample contained",
  "Results point to",
  "Evidence supports",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateContent() {
  const title = `${pick(ADJECTIVES)} ${pick(NOUNS)}`;
  const paragraphCount = randomInt(2, 5);
  const paragraphs = Array.from({ length: paragraphCount }, () => {
    const words = randomInt(15, 40);
    const starter = pick(SENTENCE_STARTERS);
    const value = (randomInt(100, 9999) / 100).toFixed(2);
    const unit = pick(["units", "samples", "readings", "points"]);
    return `${starter} ${value} ${unit}. `.repeat(Math.ceil(words / 8)).slice(0, words * 6);
  });
  const listLength = randomInt(3, 7);
  const listItems = Array.from({ length: listLength }, (_, i) => `Item ${i + 1}: ${randomInt(1, 1000)}`);
  const stats = [
    { label: "Count", value: randomInt(10, 999) },
    { label: "Rate", value: (Math.random() * 100).toFixed(1) },
    { label: "Index", value: randomInt(1, 100) },
  ];
  const generatedAt = new Date().toISOString();

  return { title, paragraphs, listItems, stats, generatedAt };
}

export default function DynamicContentPage() {
  const { title, paragraphs, listItems, stats, generatedAt } = generateContent();

  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          <Link href="/" className="hover:underline">Home</Link> / Dynamic content
        </p>

        <h1 className="text-4xl font-bold mb-2">{title}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
          Generated at {generatedAt}. Reload the page to see new content.
        </p>

        <div className="space-y-6 mb-8">
          {paragraphs.map((text, i) => (
            <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {text}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map(({ label, value }) => (
            <div
              key={label}
              className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg text-center"
            >
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-semibold mb-3">Random list</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 mb-8">
          {listItems.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          This page uses <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">force-dynamic</code> so
          every request produces new content. Useful for testing caching and refresh behavior.
        </p>
      </div>
    </div>
  );
}

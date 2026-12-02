// Prototype-only: the home page. It lists every feature built in this prototype.

import Link from "next/link";

type PrototypeFeature = {
  /** `{epic}/{feature}`, as in the handbook. */
  slug: string;
  title: string;
  /** Where the feature starts, e.g. "/alerts". */
  route: string;
  summary: string;
};

// Add one entry for each feature you build.
const FEATURES: PrototypeFeature[] = [];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm text-neutral-500">appse ai · Prototype</p>
      <h1 className="mt-1 text-2xl font-semibold">Prototyped features</h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        Every screen here uses made-up data. Nothing is saved.
      </p>

      {FEATURES.length === 0 ? (
        <p className="mt-10 rounded-lg border border-dashed border-neutral-300 p-6 text-sm text-neutral-600 dark:border-neutral-700 dark:text-neutral-400">
          No features yet. Build the first one with <code>/ds-prototype</code>.
        </p>
      ) : (
        <ul className="mt-10 divide-y divide-neutral-200 rounded-lg border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
          {FEATURES.map((feature) => (
            <li key={feature.slug}>
              <Link
                href={feature.route}
                className="block px-5 py-4 hover:bg-neutral-50 dark:hover:bg-neutral-900"
              >
                <span className="block font-medium">{feature.title}</span>
                <span className="mt-0.5 block text-sm text-neutral-600 dark:text-neutral-400">
                  {feature.summary}
                </span>
                <span className="mt-1 block text-xs text-neutral-500">{feature.slug}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

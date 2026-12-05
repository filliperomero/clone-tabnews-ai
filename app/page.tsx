import ConfettiCelebration from "./confetti-celebration";

// Regenerate the page in the background at most once per minute (ISR),
// so visitors get a cached page instead of waiting on the TabNews API.
export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getPublishedContentsCount(): Promise<number | null> {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?page=1&per_page=1&strategy=new`,
      { next: { revalidate }, signal: AbortSignal.timeout(5000) },
    );

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getPublishedContentsCount();

  return (
    <main className="construction">
      <ConfettiCelebration />
      <span className="badge">🚧 In Construction</span>
      <h1>
        Right now, we are rebuilding TabNews — a space on the internet for those
        who work in technology and need to consume content with concrete value
      </h1>
      <p className="count">
        {total !== null ? (
          <>
            <strong>{total.toLocaleString("en-US")}</strong> contents published
            on TabNews
          </>
        ) : (
          "Could not load the number of published contents right now."
        )}
      </p>
      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Visit the official TabNews site →
      </a>
    </main>
  );
}

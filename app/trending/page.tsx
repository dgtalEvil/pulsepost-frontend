import Link from 'next/link';
import { apiFetch } from '@/lib/api';

interface TrendingEntry {
  postId: string;
  score: string;
}

export default async function TrendingPage() {
  let entries: TrendingEntry[] = [];
  try {
    entries = await apiFetch('/trending', { cache: 'no-store' });
  } catch {
    entries = [];
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Trending Posts</h1>
      {entries.length === 0 ? (
        <p className="text-gray-500">No trending posts yet. Start liking and commenting!</p>
      ) : (
        <ol className="space-y-3">
          {entries.map((entry, index) => (
            <li key={entry.postId} className="flex items-center gap-4 bg-white rounded-lg border border-gray-200 p-4">
              <span className="text-2xl font-bold text-indigo-300 w-8 text-center">{index + 1}</span>
              <div className="flex-1">
                <Link href={`/posts/${entry.postId}`} className="text-indigo-600 hover:underline font-medium text-sm">
                  {entry.postId}
                </Link>
              </div>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                score: {entry.score}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

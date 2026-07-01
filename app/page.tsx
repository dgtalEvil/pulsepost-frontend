import Link from 'next/link';
import { apiFetch } from '@/lib/api';

interface Post {
  id: string;
  title: string;
  authorId: string;
  status: string;
  createdAt: string;
}

export default async function FeedPage() {
  let posts: Post[] = [];
  try {
    posts = await apiFetch('/posts', { cache: 'no-store' });
  } catch {
    posts = [];
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Latest Posts</h1>
      {posts.length === 0 ? (
        <p className="text-gray-500">No posts yet. <Link href="/posts/new" className="text-indigo-600 underline">Write the first one!</Link></p>
      ) : (
        <ul className="space-y-4">
          {posts.map((post) => (
            <li key={post.id} className="bg-white rounded-lg border border-gray-200 p-5 hover:border-indigo-300 transition-colors">
              <Link href={`/posts/${post.id}`}>
                <h2 className="text-lg font-semibold text-gray-900 hover:text-indigo-600">{post.title}</h2>
              </Link>
              <p className="text-sm text-gray-500 mt-1">
                by <span className="font-medium">{post.authorId}</span> · {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

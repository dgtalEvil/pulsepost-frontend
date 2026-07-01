import { apiFetch } from '@/lib/api';
import LikeButton from './LikeButton';
import CommentSection from './CommentSection';

interface Post {
  id: string;
  title: string;
  body: string;
  authorId: string;
  status: string;
  createdAt: string;
}

export default async function PostDetailPage({ params }: { params: { id: string } }) {
  let post: Post;
  try {
    post = await apiFetch(`/posts/${params.id}`, { cache: 'no-store' });
  } catch {
    return <p className="text-gray-500">Post not found.</p>;
  }

  return (
    <div className="space-y-8">
      <article className="bg-white rounded-lg border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{post.title}</h1>
        <p className="text-sm text-gray-500 mb-4">
          by <span className="font-medium">{post.authorId}</span> · {new Date(post.createdAt).toLocaleDateString()}
        </p>
        <p className="text-gray-800 whitespace-pre-wrap">{post.body}</p>
        <div className="mt-6 pt-4 border-t border-gray-100">
          <LikeButton postId={post.id} />
        </div>
      </article>
      <CommentSection postId={post.id} />
    </div>
  );
}

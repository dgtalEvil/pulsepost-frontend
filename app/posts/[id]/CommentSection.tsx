'use client';

import { useState, useEffect } from 'react';
import { apiFetch } from '@/lib/api';

interface Comment {
  id: string;
  authorId: string;
  body: string;
  createdAt: string;
}

export default function CommentSection({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [body, setBody] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'rate-limited' | 'error'>('idle');

  async function loadComments() {
    try {
      const all = await apiFetch('/posts', { cache: 'no-store' });
      // Comments aren't returned by GET /posts/:id — we skip listing for now
      // and just show submitted comments via local state
      void all;
    } catch {}
  }

  useEffect(() => { loadComments(); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setStatus('submitting');
    try {
      const comment = await apiFetch('/comments', {
        method: 'POST',
        body: JSON.stringify({ postId, body }),
      });
      setComments((prev) => [...prev, comment]);
      setBody('');
      setStatus('idle');
    } catch (err: unknown) {
      if (err instanceof Error && err.message.startsWith('429')) {
        setStatus('rate-limited');
      } else {
        setStatus('error');
      }
      setTimeout(() => setStatus('idle'), 3000);
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Comments</h2>

      {comments.length > 0 && (
        <ul className="space-y-3 mb-6">
          {comments.map((c) => (
            <li key={c.id} className="border-l-2 border-indigo-200 pl-3">
              <p className="text-sm text-gray-800">{c.body}</p>
              <p className="text-xs text-gray-400 mt-1">by {c.authorId}</p>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write a comment..."
          rows={3}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        {status === 'rate-limited' && (
          <p className="text-sm text-amber-600">You're commenting too fast, wait a moment</p>
        )}
        {status === 'error' && (
          <p className="text-sm text-red-500">Something went wrong, try again</p>
        )}
        <button
          type="submit"
          disabled={status === 'submitting' || !body.trim()}
          className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
        >
          {status === 'submitting' ? 'Posting…' : 'Post Comment'}
        </button>
      </form>
    </div>
  );
}

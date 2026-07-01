'use client';

import { useState } from 'react';
import { apiFetch } from '@/lib/api';

export default function LikeButton({ postId }: { postId: string }) {
  const [state, setState] = useState<'idle' | 'liked' | 'duplicate' | 'error'>('idle');

  async function handleLike() {
    try {
      await apiFetch('/likes', {
        method: 'POST',
        body: JSON.stringify({ postId }),
      });
      setState('liked');
    } catch (err: unknown) {
      if (err instanceof Error && err.message.startsWith('409')) {
        setState('duplicate');
      } else {
        setState('error');
      }
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleLike}
        disabled={state === 'liked' || state === 'duplicate'}
        className="flex items-center gap-2 px-4 py-2 rounded-md border text-sm font-medium transition-colors disabled:opacity-60
          border-indigo-300 text-indigo-600 hover:bg-indigo-50 disabled:hover:bg-transparent"
      >
        ♥ Like
      </button>
      {state === 'liked' && <span className="text-sm text-green-600">Liked!</span>}
      {state === 'duplicate' && <span className="text-sm text-gray-500">Already liked</span>}
      {state === 'error' && <span className="text-sm text-red-500">Something went wrong</span>}
    </div>
  );
}

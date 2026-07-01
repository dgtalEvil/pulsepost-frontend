import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'PulsePost',
  description: 'A content platform with real-time engagement',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-6">
          <Link href="/" className="text-xl font-bold text-indigo-600">PulsePost</Link>
          <Link href="/trending" className="text-gray-600 hover:text-indigo-600 text-sm">Trending</Link>
          <Link href="/posts/new" className="ml-auto bg-indigo-600 text-white text-sm px-4 py-2 rounded-md hover:bg-indigo-700">
            New Post
          </Link>
        </nav>
        <main className="max-w-3xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}

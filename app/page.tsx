'use client'

import { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { LucideHome, LucideSearch, LucideUser } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'test-060',
  description: 'Online Marketplace Application',
};

export default function HomePage() {
  return (
    <div className={`${inter.className} flex flex-col items-center justify-center min-h-screen py-2`}>
      <div className="flex items-center justify-between w-full max-w-2xl px-4 md:px-0">
        <Link href="/" className="text-2xl font-bold">
          test-060
        </Link>
        <nav>
          <ul className="flex items-center space-x-4">
            <li>
              <Link href="/search" className="flex items-center space-x-1">
                <LucideSearch size={20} />
                <span>Search</span>
              </Link>
            </li>
            <li>
              <Link href="/profile" className="flex items-center space-x-1">
                <LucideUser size={20} />
                <span>Profile</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <main className="flex flex-col items-center justify-center flex-1 w-full px-4 md:px-0">
        <section className="flex flex-col items-center justify-center flex-1 w-full">
          <h1 className="text-4xl font-bold">Welcome to test-060</h1>
          <p className="mt-2 text-xl text-center">
            Start browsing and discovering new products and services on our marketplace.
          </p>
        </section>
      </main>
      <footer className="flex items-center justify-center w-full max-w-2xl px-4 md:px-0">
        <p>© 2023 test-060. All rights reserved.</p>
      </footer>
    </div>
  );
}

Please note that this code is a basic example and may need to be adjusted to fit your specific needs.
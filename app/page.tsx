import Link from 'next/link';
import packageJson from '@/package.json';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-8">      
        <h1 className="text-6xl font-bold text-blue-900 mb-4">
          Arena under press
        </h1>
        <p className="text-xl text-blue-700 mb-8">
          Tren på Arena-systemet i en morsom simulator. Håndter pasienter effektivt og hold køen kort!
        </p>

        <Link href="/simulering"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 px-12 rounded-lg text-2xl transition-colors shadow-lg hover:shadow-xl">
          Start simulering
        </Link>

        <Link href="/admin"
              className="block mt-8 text-blue-600 hover:text-blue-800 underline text-sm">
          Admin
        </Link>

        <div className="fixed bottom-4 right-4 text-xs text-blue-400">
          v{packageJson.version}
        </div>
    </div>
  );
}

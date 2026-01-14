import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-4">
      <div className="max-w-4xl w-full text-center space-y-8">
        {/* Logo section with floating animation */}
        <div className="floating">
          <Link href="/Waskitha" className="block transition-all duration-300 hover:scale-105">
            <Image
              src="/images/Logo.png"
              alt="Waskitha Logo"
              width={300}
              height={300}
              className="mx-auto cursor-pointer rounded-xl shadow-lg hover-glow"
            />
          </Link>
        </div>

        {/* Title with gradient text */}
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#2596be] to-[#1b79a0] bg-clip-text text-transparent">
          Welcome to Waskitha
        </h1>

        {/* Call to action button with gradient */}
        <div className="pt-6">
          <Link
            href="/Waskitha"
            className="inline-block px-8 py-4 bg-gradient-primary text-white font-semibold rounded-lg shadow-lg hover-glow hover-scale transition-all duration-300 transform"
          >
            Explore Documentation
          </Link>
        </div>
      </div>
    </div>
  );
}

import { SignatureAPLogo } from './Navbar';

export function Footer() {
  return (
    <footer id="footer" className="relative border-t border-[#303236] bg-[#08090A]/90 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 px-5 text-center sm:px-8">
        <SignatureAPLogo compact />
        <p className="font-mono text-xs tracking-[0.22em] text-[#B96D42]">
          // BUILDING IMMERSIVE FUTURES //
        </p>
      </div>
    </footer>
  );
}

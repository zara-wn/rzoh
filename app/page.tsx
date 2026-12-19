import WaitlistForm from "./waitlist-form";

function LogoMark() {
  return (
    <svg
      viewBox="0 0 84 56"
      className="w-14 h-auto text-[#f3ede1]"
      fill="currentColor"
      aria-hidden="true"
    >
      <ellipse cx="42" cy="6" rx="40" ry="5" />
      <ellipse cx="42" cy="18" rx="41" ry="6.5" />
      <ellipse cx="42" cy="40" rx="42" ry="13" />
    </svg>
  );
}

function BuildIcon() {
  return (
    <svg
      viewBox="0 0 32 28"
      className="w-6 h-5 text-[#e5e5e5]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14 0 A14 14 0 0 0 14 28 Z" />
      <path d="M22 0 A14 14 0 0 0 22 28 Z" opacity="0.75" />
      <path d="M30 0 A14 14 0 0 0 30 28 Z" opacity="0.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-xl flex flex-col items-center text-center">
        <LogoMark />

        <p className="mt-5 pl-[0.3em] text-4xl sm:text-5xl font-light tracking-[0.3em] text-[#f3ede1]">
          rzoh
        </p>

        <h1 className="mt-10 text-3xl sm:text-5xl font-bold leading-tight text-[#efefef]">
          wealth is a system
          <br />
          you are the architect
        </h1>

        <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-[#e5e5e5]">
          rzoh is a wealth building systems app that helps you learn the basics,
          plan with your own numbers, and build one step at a time.
        </p>

        <WaitlistForm />

        <div className="mt-10 flex items-center justify-center gap-4 text-xl sm:text-2xl text-white">
          <span>learn</span>
          <span className="inline-block w-3 h-3 rotate-45 rounded-[2px] bg-[#e5e5e5]" aria-hidden="true" />
          <span>plan</span>
          <span className="inline-block w-5 h-4 rounded-sm bg-[#e5e5e5]" aria-hidden="true" />
          <span>build</span>
          <BuildIcon />
        </div>
      </div>
    </main>
  );
}
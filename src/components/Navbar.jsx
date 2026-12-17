import { NAV } from "../data/content";

const NAV_START = 2.0; // sekunder
const NAV_STEP = 0.15;

export default function Navbar() {
  return (
    <header>
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-[1440px] items-center justify-end px-6 py-7 md:px-16"
      >
        <ul className="m-0 flex list-none items-center gap-5 p-0 text-[18px] font-normal md:gap-7">
          {NAV.links.map(({ label, href }, i) => (
            <li
              key={href}
              style={{
                // Sista länken i listan glider in först, första länken sist
                animationDelay: `${
                  NAV_START + (NAV.links.length - 1 - i) * NAV_STEP
                }s`,
              }}
              className="animate-nav-in motion-reduce:animate-none"
            >
              <a
                href={href}
                className="inline-block py-2 underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:text-accent focus-visible:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

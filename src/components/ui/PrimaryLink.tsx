import { ArrowIcon } from "./ArrowIcon";

export function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white px-5 py-3.5 text-sm font-semibold text-black transition duration-300 hover:scale-[1.02] hover:bg-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-400/70">
      {children}
      <span className="grid h-7 w-7 place-items-center rounded-full bg-black text-white transition-transform duration-300 group-hover:rotate-45">
        <ArrowIcon className="h-4 w-4" />
      </span>
    </a>
  );
}

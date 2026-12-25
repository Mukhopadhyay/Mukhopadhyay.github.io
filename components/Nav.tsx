import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import CommandPaletteTrigger from "./CommandPaletteTrigger";
import NavLinks from "./NavLinks";

export default function Nav({ showBlog }: { showBlog: boolean }) {
  return (
    <header className="site-chrome w-full">
      <div className="mx-auto flex max-w-[46rem] flex-wrap items-center justify-between gap-x-4 px-5 pt-4">
        <Link
          href="/"
          className="-ml-1 inline-flex min-h-10 items-center whitespace-nowrap px-1 text-sm font-medium tracking-tight"
        >
          <span>@Mukhopadhyay</span>
        </Link>
        <div className="order-last -mx-1.5 w-full sm:order-none sm:mx-0 sm:ml-auto sm:w-auto">
          <NavLinks showBlog={showBlog} />
        </div>
        <div className="flex items-center sm:-ml-1">
          <CommandPaletteTrigger />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

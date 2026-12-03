import Link from "next/link";
import { navLinks, site } from "@/data/site";
import T from "@/components/ui/T";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-lg font-semibold">{site.name}</p>
          <p className="mt-1 font-mono text-xs text-muted">
            <T en={site.role} id={site.roleId} />
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition hover:text-strong">
                <T en={link.label} id={link.labelId} />
              </Link>
            </li>
          ))}
        </ul>

        <SocialLinks />
      </div>
      <p className="border-t border-line py-5 text-center font-mono text-xs text-muted">
        © {site.name}. <T en="Built with Next.js." id="Dibuat dengan Next.js." />
      </p>
    </footer>
  );
}

import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/data/site";
import { tones } from "@/components/ui/IconTile";

const links: { name: string; href: string; Icon: IconType; tone: keyof typeof tones }[] = [
  { name: "GitHub", href: site.github, Icon: FaGithub, tone: "ink" },
  { name: "LinkedIn", href: site.linkedin, Icon: FaLinkedinIn, tone: "ink" },
  { name: "Instagram", href: site.instagram, Icon: FaInstagram, tone: "ink" },
  { name: "Email", href: `mailto:${site.email}`, Icon: FaEnvelope, tone: "ink" },
];

// Tombol ikon ke profil sosial gradasi modern dalam keluarga warna tema (nama untuk pembaca layar).
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-3 ${className}`}>
      {links.map(({ name, href, Icon, tone }) => (
        <li key={name}>
          <a
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={name}
            title={name}
                       style={{ background: tones[tone], boxShadow: "0 10px 24px -12px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.14), inset 0 0 0 1px rgba(148,163,184,.22)" }}
            className="grid h-12 w-12 place-items-center rounded-2xl text-xl text-white transition hover:-translate-y-0.5 hover:brightness-110"
          >
            <Icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

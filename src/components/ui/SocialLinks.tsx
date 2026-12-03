import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/data/site";

const links = [
  { name: "GitHub", href: site.github, Icon: FaGithub, bg: "var(--gh-bg)", fg: "var(--gh-fg)" },
  { name: "LinkedIn", href: site.linkedin, Icon: FaLinkedinIn, bg: "#0A66C2", fg: "#fff" },
  { name: "Instagram", href: site.instagram, Icon: FaInstagram, bg: "#E4405F", fg: "#fff" },
  { name: "Email", href: `mailto:${site.email}`, Icon: FaEnvelope, bg: "#EA4335", fg: "#fff" },
];

// Tombol ikon ke profil sosial dengan warna resmi tiap platform (nama untuk pembaca layar).
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-3 ${className}`}>
      {links.map(({ name, href, Icon, bg, fg }) => (
        <li key={name}>
          <a
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={name}
            title={name}
            style={{ backgroundColor: bg, color: fg }}
            className="grid h-12 w-12 place-items-center rounded-2xl text-xl transition hover:-translate-y-0.5 hover:brightness-110"
          >
            <Icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

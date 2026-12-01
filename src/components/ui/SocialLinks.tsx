import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/data/site";

const links = [
  { name: "GitHub", href: site.github, Icon: FaGithub },
  { name: "LinkedIn", href: site.linkedin, Icon: FaLinkedinIn },
  { name: "Instagram", href: site.instagram, Icon: FaInstagram },
  { name: "Email", href: `mailto:${site.email}`, Icon: FaEnvelope },
];

// Tombol ikon ke profil sosial (tanpa teks; nama tersedia untuk pembaca layar).
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-3 ${className}`}>
      {links.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={name}
            title={name}
            className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-surface/60 text-xl text-fg transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
          >
            <Icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

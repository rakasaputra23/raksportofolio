import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/data/site";

const links = [
  { name: "GitHub", href: site.github, Icon: FaGithub },
  { name: "LinkedIn", href: site.linkedin, Icon: FaLinkedinIn },
  { name: "Instagram", href: site.instagram, Icon: FaInstagram },
  { name: "Email", href: `mailto:${site.email}`, Icon: FaEnvelope },
];

// Ikon sosial: hanya bentuk ikon bergradasi biru, tanpa kotak latar (nama untuk pembaca layar).
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-4 ${className}`}>
      {links.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={name}
            title={name}
            className="group grid h-12 w-12 place-items-center"
          >
            <Icon aria-hidden className="contact-ic h-8 w-8" />
          </a>
        </li>
      ))}
    </ul>
  );
}

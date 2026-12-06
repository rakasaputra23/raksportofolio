import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { site } from "@/data/site";

const links = [
  { name: "GitHub", href: site.github, Icon: FaGithub },
  { name: "LinkedIn", href: site.linkedin, Icon: FaLinkedinIn },
  { name: "Instagram", href: site.instagram, Icon: FaInstagram },
  { name: "Email", href: `mailto:${site.email}`, Icon: FaEnvelope },
];

// Ikon sosial: hanya bentuk ikon berwarna netral (menyatu dengan teks), tanpa kotak latar (nama untuk pembaca layar).
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <TooltipProvider delayDuration={150}>
    <ul className={`flex gap-4 ${className}`}>
      {links.map(({ name, href, Icon }) => (
        <li key={name}>
          <Tooltip>
          <TooltipTrigger asChild>
          <a
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={name}
            className="group grid h-12 w-12 place-items-center"
          >
            <Icon aria-hidden className="h-7 w-7 text-fg/70 transition duration-300 group-hover:-translate-y-0.5 group-hover:text-strong" />
          </a>
          </TooltipTrigger>
          <TooltipContent>{name}</TooltipContent>
          </Tooltip>
        </li>
      ))}
    </ul>
    </TooltipProvider>
  );
}

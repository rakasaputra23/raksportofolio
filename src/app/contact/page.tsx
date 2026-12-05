import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import T from "@/components/ui/T";
import type { IconType } from "react-icons";
import {
  FaArrowUpRightFromSquare,
  FaEnvelope,
  FaFileLines,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaLocationDot,
  FaWhatsapp,
} from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Mohammad Raka Saputra.",
  alternates: { canonical: "/contact" },
};

const githubHandle = site.github.replace("https://github.com/", "@");

const card =
  "group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:-translate-y-0.5 hover:border-accent/60 sm:p-5";

// Logo datar (flat) dengan warna resmi tiap platform.
function Logo({ Icon, color, fg = "#fff" }: { Icon: IconType; color: string; fg?: string }) {
  return (
    <span
      aria-hidden
      className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl"
      style={{ backgroundColor: color, color: fg }}
    >
      <Icon />
    </span>
  );
}

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <div>
        <p className="font-mono text-sm text-accent">{"// contact"}</p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-6xl">
          <T
            en={
              <>
                Let&apos;s <span className="text-gradient">talk</span>
              </>
            }
            id={
              <>
                Mari <span className="text-gradient">ngobrol</span>
              </>
            }
          />
        </h1>
        <p className="mt-5 max-w-2xl text-muted">
          <T
            en="Looking for an IT graduate for software, infrastructure, or networking work, or have a project in mind? Or just want to say hello? Email or WhatsApp are the fastest ways to reach me. I am happy to hear from you."
            id="Mencari lulusan TI untuk pekerjaan software, infrastruktur, atau jaringan, atau punya proyek? Atau sekadar ingin menyapa? Email atau WhatsApp adalah cara tercepat menghubungi saya. Saya senang mendengar dari Anda."
          />
        </p>
      </div>

      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        <a href={`mailto:${site.email}`} className={`${card} sm:col-span-2`}>
          <Logo Icon={FaEnvelope} color="#EA4335" />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">Email</span>
            <span className="block break-all font-heading text-lg font-semibold sm:text-xl">{site.email}</span>
          </span>
          <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
        </a>

        <T
          en={
            <a href={site.whatsapp.en} target="_blank" rel="noopener noreferrer" className={card}>
              <Logo Icon={FaWhatsapp} color="#25D366" />
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-xs text-muted">WhatsApp</span>
                <span className="block font-heading text-lg font-semibold">Chat directly</span>
              </span>
              <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
            </a>
          }
          id={
            <a href={site.whatsapp.id} target="_blank" rel="noopener noreferrer" className={card}>
              <Logo Icon={FaWhatsapp} color="#25D366" />
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-xs text-muted">WhatsApp</span>
                <span className="block font-heading text-lg font-semibold">Chat langsung</span>
              </span>
              <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
            </a>
          }
        />

        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={card}>
          <Logo Icon={FaLinkedinIn} color="#0A66C2" />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">LinkedIn</span>
            <span className="block font-heading text-lg font-semibold">Mohammad Raka Saputra</span>
          </span>
          <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
        </a>

        <a href={site.github} target="_blank" rel="noopener noreferrer" className={card}>
          <Logo Icon={FaGithub} color="var(--gh-bg)" fg="var(--gh-fg)" />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">GitHub</span>
            <span className="block font-heading text-lg font-semibold">{githubHandle}</span>
          </span>
          <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
        </a>

        <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={card}>
          <Logo Icon={FaInstagram} color="#E4405F" />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">Instagram</span>
            <span className="block font-heading text-lg font-semibold">@raksvne</span>
          </span>
          <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
        </a>

        <div className={card}>
          <Logo Icon={FaFileLines} color="#F59E0B" fg="#1A1204" />
          <Link href={site.cvPage} className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">Curriculum Vitae</span>
            <span className="block font-heading text-lg font-semibold transition group-hover:text-accent">
              <T en="View CV" id="Lihat CV" />
            </span>
          </Link>
          <a
            href={site.cv}
            download="Resume Mohammad Raka Saputra.pdf"
            className="shrink-0 rounded-lg border border-line px-3 py-1.5 text-xs font-medium transition hover:border-accent/60"
          >
            <T en="Download" id="Unduh" />
          </a>
        </div>

        <div className={`${card} sm:col-span-2`}>
          <Logo Icon={FaLocationDot} color="#8B5CF6" />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">
              <T en="Location" id="Lokasi" />
            </span>
            <span className="block font-heading text-lg font-semibold">{site.location}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

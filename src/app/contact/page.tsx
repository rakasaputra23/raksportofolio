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
  "group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 hover:border-accent/60 sm:p-5";

// Logo modern: hanya bentuk ikon dengan gradasi biru, tanpa kotak latar.
function Logo({ Icon }: { Icon: IconType; tone?: string }) {
  return (
    <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center">
      <Icon className="social-ic h-9 w-9 text-fg/70" />
    </span>
  );
}

const desc = "mt-0.5 block text-sm text-muted";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="slide-up">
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
          <Logo Icon={FaEnvelope} />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">Email</span>
            <span className="block break-all font-heading text-lg font-semibold sm:text-xl">{site.email}</span>
          </span>
          <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
        </a>

        <T
          en={
            <a href={site.whatsapp.en} target="_blank" rel="noopener noreferrer" className={card}>
              <Logo Icon={FaWhatsapp} />
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-xs text-muted">WhatsApp</span>
                <span className="block font-heading text-lg font-semibold">Chat with me directly</span>
                <span className={desc}>Good for quick questions and project inquiries.</span>
              </span>
              <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
            </a>
          }
          id={
            <a href={site.whatsapp.id} target="_blank" rel="noopener noreferrer" className={card}>
              <Logo Icon={FaWhatsapp} />
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-xs text-muted">WhatsApp</span>
                <span className="block font-heading text-lg font-semibold">Chat langsung dengan saya</span>
                <span className={desc}>Cocok untuk pertanyaan singkat dan tawaran proyek.</span>
              </span>
              <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
            </a>
          }
        />

        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={card}>
          <Logo Icon={FaLinkedinIn} />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">LinkedIn</span>
            <span className="block font-heading text-lg font-semibold">Mohammad Raka Saputra</span>
            <span className={desc}>
              <T en="Connect with me professionally." id="Terhubung dengan saya secara profesional." />
            </span>
          </span>
          <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
        </a>

        <a href={site.github} target="_blank" rel="noopener noreferrer" className={card}>
          <Logo Icon={FaGithub} />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">GitHub</span>
            <span className="block font-heading text-lg font-semibold">{githubHandle}</span>
            <span className={desc}>
              <T en="Browse my repositories and code." id="Jelajahi repositori dan kode saya." />
            </span>
          </span>
          <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
        </a>

        <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={card}>
          <Logo Icon={FaInstagram} />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">Instagram</span>
            <span className="block font-heading text-lg font-semibold">@raksvne</span>
            <span className={desc}>
              <T en="Follow my daily activity." id="Ikuti keseharian saya." />
            </span>
          </span>
          <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
        </a>

        <div className={card}>
          <Logo Icon={FaFileLines} />
          <Link href={site.cvPage} className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">Curriculum Vitae</span>
            <span className="block font-heading text-lg font-semibold transition group-hover:text-accent">
              <T en="View CV" id="Lihat CV" />
            </span>
            <span className={desc}>
              <T en="View my CV right here on the site, or download a copy for later." id="Lihat CV saya langsung di situs ini, atau unduh salinannya untuk nanti." />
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

        <a
          href="https://goo.gl/maps/PcCyUz7DpmuEsYi77"
          target="_blank"
          rel="noopener noreferrer"
          className={`${card} sm:col-span-2`}
        >
          <Logo Icon={FaLocationDot} />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-xs text-muted">
              <T en="Location" id="Lokasi" />
            </span>
            <span className="block font-heading text-lg font-semibold">{site.location}</span>
            <span className={desc}>
              <T en="Open the map in Google Maps" id="Buka peta di Google Maps" />
            </span>
          </span>
          <FaArrowUpRightFromSquare aria-hidden className="shrink-0 text-muted transition group-hover:text-accent" />
        </a>
      </div>

      {/* Peta lokasi */}
      <div className="slide-up mt-8 overflow-hidden rounded-2xl border border-line bg-surface">
        <iframe
          title="Map"
          src="https://maps.google.com/maps?ll=-7.4728616,112.7286893&z=15&output=embed"
          className="h-72 w-full border-0 sm:h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Informasi tambahan */}
      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            t: { en: "What I can help with", id: "Yang bisa saya bantu" },
            d: {
              en: "Web apps with Laravel and React, Android apps with Kotlin, system design, databases, and basic networking and infrastructure.",
              id: "Aplikasi web dengan Laravel dan React, aplikasi Android dengan Kotlin, perancangan sistem, basis data, serta jaringan dan infrastruktur dasar.",
            },
          },
          {
            t: { en: "Availability", id: "Ketersediaan" },
            d: {
              en: "Open to full-time roles, internships, and freelance projects. Remote or on-site in East Java.",
              id: "Terbuka untuk pekerjaan penuh waktu, magang, dan proyek freelance. Remote atau langsung di Jawa Timur.",
            },
          },
          {
            t: { en: "Response time", id: "Waktu balasan" },
            d: {
              en: "I usually reply within 1 to 2 days. For urgent matters, WhatsApp is the fastest.",
              id: "Biasanya saya membalas dalam 1 sampai 2 hari. Untuk hal mendesak, WhatsApp paling cepat.",
            },
          },
        ].map((b) => (
          <div key={b.t.en} className="card-glow slide-up rounded-2xl border border-line bg-surface/60 p-5">
            <h3 className="font-heading text-base font-semibold">
              <T en={b.t.en} id={b.t.id} />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              <T en={b.d.en} id={b.d.id} />
            </p>
          </div>
        ))}
      </div>

      <div className="slide-up mt-8 rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
        <h3 className="font-heading text-base font-semibold">
          <T en="Tips for a faster reply" id="Tips agar balasan lebih cepat" />
        </h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
          <li>
            <T en="Briefly describe your project or role and your timeline." id="Jelaskan singkat proyek atau posisinya dan jadwalnya." />
          </li>
          <li>
            <T en="Mention your budget range or the type of collaboration." id="Sebutkan kisaran anggaran atau bentuk kerja samanya." />
          </li>
          <li>
            <T en="Include links or references if you have them." id="Sertakan tautan atau referensi jika ada." />
          </li>
        </ul>
        <p className="mt-4 text-sm text-muted">
          <T en="Languages: Indonesian and English." id="Bahasa: Indonesia dan Inggris." />
        </p>
      </div>
    </div>
  );
}

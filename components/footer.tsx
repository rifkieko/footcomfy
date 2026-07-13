import Image from "next/image";
import { Phone, MessageCircle, Camera, MapPin } from "lucide-react";
import { NAV_LINKS, CONTACT, WHATSAPP_URL, TAGLINE } from "@/lib/site";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <a href="#home" className="flex items-center gap-2.5">
              <Image
                src="/images/footcomfy-logo.png"
                alt="FootComfy logo"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-contain"
              />
              <span className="text-lg font-bold tracking-tight text-primary">
                Foot<span className="text-secondary">Comfy</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
              {TAGLINE}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-primary">
              Navigasi
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-secondary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-primary">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/[-\s]/g, "")}`}
                  className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-secondary"
                >
                  <Phone className="h-4 w-4" />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-secondary"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp: {CONTACT.whatsapp}
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                {CONTACT.address}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-primary">
              Ikuti Kami
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-secondary"
                >
                  <Camera className="h-4 w-4" />
                  Instagram {CONTACT.instagram}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-secondary"
                >
                  <span className="flex h-4 w-4 items-center justify-center text-xs font-bold">
                    T
                  </span>
                  TikTok {CONTACT.tiktok}
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                {CONTACT.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} FootComfy. Semua hak dilindungi.</p>
          <p>{TAGLINE}</p>
        </div>
      </div>
    </footer>
  );
}

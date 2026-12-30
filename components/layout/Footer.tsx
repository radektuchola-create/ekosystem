import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { firma, nawigacja } from "@/content/firma";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-100">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/logo/eko-system-logo-2026.png"
            alt={firma.nazwaPelna}
            width={900}
            height={292}
            sizes="220px"
            className="h-16 w-auto rounded-btn bg-white px-3 py-2"
          />
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Projekty i nadzór sieci sanitarnych, od formalności po realizację.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Nawigacja
          </h3>
          <ul className="mt-4 space-y-2">
            {nawigacja.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-slate-200 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Kontakt
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li>
              <a href={firma.telefonHref} className="flex items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                {firma.telefon}
              </a>
            </li>
            <li>
              <a href={firma.emailHref} className="flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                {firma.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>
                {firma.adres.ulica},
                <br />
                {firma.adres.kodPocztowy} {firma.adres.miasto}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Zasięg działania
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-200">
            Przyjmuję zlecenia z całej Polski.
            <br />
            Gminy, zakłady komunalne i inwestorzy prywatni.
          </p>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-300 sm:flex-row">
          <p>© {new Date().getFullYear()} {firma.nazwaPelna}. Wszelkie prawa zastrzeżone.</p>
          <Link href="/polityka-prywatnosci" className="hover:text-white">
            Polityka prywatności
          </Link>
        </Container>
      </div>
    </footer>
  );
}

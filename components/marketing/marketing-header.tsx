"use client";
import { Menu, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetClose,
  SheetDescription,
} from "@/components/ui/sheet";

const links = [
  ["/examens", "Préparations"],
  ["/#methode", "Méthode"],
  ["/tarifs", "Tarifs"],
  ["/faq", "FAQ"],
];

export function MarketingHeader() {
  const pathname = usePathname();
  const items = links.map(([href, label]) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
    >
      {label}
    </Link>
  ));
  return (
    <header className="masthead">
      <div className="wrap">
        <Link href="/" className="brand">
          <Image src="/logo-psychos.png" alt="" width={48} height={48} />
          Psychometriques.fr
        </Link>
        <nav aria-label="Navigation principale">{items}</nav>
        <div className="account-links">
          <Link href="/sign-in">Connexion</Link>
          <Link href="/examens" className="action">
            Commencer <ArrowUpRight size={16} />
          </Link>
        </div>
        <Sheet>
          <SheetTrigger className="lg:hidden p-2" aria-label="Ouvrir le menu">
            <Menu />
          </SheetTrigger>
          <SheetContent className="bg-[#fef9f0] text-[#45121d] p-6 overflow-y-auto">
            <SheetTitle className="font-serif text-2xl text-[#45121d]">
              Psychometriques.fr
            </SheetTitle>
            <SheetDescription className="sr-only">
              Navigation principale
            </SheetDescription>
            <nav className="grid font-serif text-2xl [&_a]:border-b [&_a]:border-[#d8cbbc] [&_a]:py-4">
              {[
                ...items,
                <Link href="/psychometriques" key="psy">
                  Psychométriques
                </Link>,
                <Link href="/langues" key="languages">
                  AMIRNET et YAELNET
                </Link>,
                <Link key="login" href="/sign-in">
                  Connexion
                </Link>,
              ].map((item) => (
                <SheetClose asChild key={item.key}>
                  {item}
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

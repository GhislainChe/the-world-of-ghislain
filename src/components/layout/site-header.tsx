import Link from "next/link";

import { Container } from "@/components/ui/container";

const PRIMARY_LINKS = [
  { label: "Story", href: "/#story" },
  { label: "Disciplines", href: "/#disciplines" },
  { label: "Selected Work", href: "/#work" },
  { label: "Contact", href: "/#contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="site-header-inner" width="wide">
        <Link className="site-brand" href="/">
          ghislain<span aria-hidden="true">.</span>
        </Link>
        <nav aria-label="Primary" className="site-nav">
          <ul className="site-nav-list">
            {PRIMARY_LINKS.map((item) => (
              <li key={item.href}>
                <Link className="site-nav-link" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

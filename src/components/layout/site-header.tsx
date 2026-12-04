import Link from "next/link";

import { Container } from "@/components/ui/container";

const PRIMARY_LINKS = [
  { label: "My World", href: "/#story" },
  { label: "My Work", href: "/#work" },
  { label: "Playground", href: "/#playground" },
  { label: "Right Now", href: "/#now" },
  { label: "Say Hi", href: "/#contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="site-header-inner" width="wide">
        <Link className="site-brand" href="/">
          ghislain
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

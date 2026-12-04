import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Divider } from "@/components/ui/divider";
import { Text } from "@/components/ui/text";

const FOOTER_LINKS = [
  { label: "My World", href: "/#story" },
  { label: "My Work", href: "/#work" },
  { label: "Playground", href: "/#playground" },
  { label: "Right Now", href: "/#now" },
  { label: "Say Hi", href: "/#contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Divider />
      <Container className="site-footer-inner" width="wide">
        <div className="site-footer-grid">
          <div className="site-footer-identity">
            <p className="site-footer-wordmark">ghislain</p>
            <Text variant="supporting">I build what people use and feel.</Text>
          </div>
          <nav aria-label="Footer" className="site-footer-nav">
            <ul className="site-footer-links">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link className="site-nav-link" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="site-footer-meta">
          <Text variant="label">Yaoundé, Cameroon</Text>
          <Text variant="supporting">
            © {new Date().getFullYear()} Ndong Ghislain Che
          </Text>
        </div>
      </Container>
    </footer>
  );
}

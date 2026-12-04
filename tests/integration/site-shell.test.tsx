import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import PublicLayout from "@/app/(public)/layout";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

afterEach(cleanup);

const EXPECTED_ANCHORS = [
  { name: "My World", href: "/#story" },
  { name: "My Work", href: "/#work" },
  { name: "Playground", href: "/#playground" },
  { name: "Right Now", href: "/#now" },
  { name: "Say Hi", href: "/#contact" },
] as const;

describe("SiteHeader", () => {
  it("renders the brand link and primary navigation", () => {
    render(<SiteHeader />);

    const banner = screen.getByRole("banner");
    const brandLink = within(banner).getByRole("link", { name: "ghislain" });
    expect(brandLink).toHaveAttribute("href", "/");

    const nav = within(banner).getByRole("navigation", { name: "Primary" });
    for (const item of EXPECTED_ANCHORS) {
      expect(
        within(nav).getByRole("link", { name: item.name }),
      ).toHaveAttribute("href", item.href);
    }
  });
});

describe("SiteFooter", () => {
  it("renders tagline, footer navigation, location, and copyright", () => {
    render(<SiteFooter />);

    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByText("I build what people use and feel."),
    ).toBeInTheDocument();
    expect(within(footer).getByText("Yaoundé, Cameroon")).toBeInTheDocument();
    expect(within(footer).getByText(/Ndong Ghislain Che/)).toBeInTheDocument();

    const nav = within(footer).getByRole("navigation", { name: "Footer" });
    for (const item of EXPECTED_ANCHORS) {
      expect(
        within(nav).getByRole("link", { name: item.name }),
      ).toHaveAttribute("href", item.href);
    }
  });
});

describe("PublicLayout", () => {
  it("renders skip link, header, main landmark, and footer", () => {
    render(
      <PublicLayout>
        <p>Page body</p>
      </PublicLayout>,
    );

    const skipLink = screen.getByRole("link", { name: "Skip to main content" });
    expect(skipLink).toHaveAttribute("href", "#main-content");
    expect(screen.getByRole("banner")).toBeInTheDocument();

    const main = screen.getByRole("main");
    expect(main).toHaveAttribute("id", "main-content");
    expect(within(main).getByText("Page body")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});

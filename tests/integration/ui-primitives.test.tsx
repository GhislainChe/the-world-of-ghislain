import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Divider } from "@/components/ui/divider";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";

describe("Button", () => {
  it("renders a semantic button with predictable defaults and handles activation", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Explore</Button>);

    const button = screen.getByRole("button", { name: "Explore" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveAttribute("data-variant", "primary");
    expect(button).toHaveAttribute("data-size", "medium");

    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("supports variants, submit type, disabled state, and keyboard focus", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <>
        <Button size="small" variant="secondary" type="submit">
          Save
        </Button>
        <Button disabled onClick={onClick} variant="quiet">
          Unavailable
        </Button>
      </>,
    );

    const saveButton = screen.getByRole("button", { name: "Save" });
    const unavailableButton = screen.getByRole("button", {
      name: "Unavailable",
    });
    expect(saveButton).toHaveAttribute("type", "submit");
    expect(saveButton).toHaveAttribute("data-size", "small");
    expect(saveButton).toHaveAttribute("data-variant", "secondary");
    expect(unavailableButton).toBeDisabled();
    expect(unavailableButton).toHaveAttribute("data-variant", "quiet");

    await user.tab();
    expect(saveButton).toHaveFocus();
    await user.click(unavailableButton);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("layout primitives", () => {
  it("provides a constrained container with a selectable width", () => {
    render(
      <Container className="story-container" width="content">
        Story content
      </Container>,
    );

    const container = screen.getByText("Story content");
    expect(container).toHaveClass("layout-container", "story-container");
    expect(container).toHaveAttribute("data-width", "content");
  });

  it("sets an optional section theme and spacing without imposing a theme by default", () => {
    render(
      <>
        <Section aria-label="Night section" spacing="loose" theme="dark">
          Night
        </Section>
        <Section aria-label="Inherited section">Inherited</Section>
      </>,
    );

    const themed = screen.getByRole("region", { name: "Night section" });
    const inherited = screen.getByRole("region", {
      name: "Inherited section",
    });
    expect(themed).toHaveAttribute("data-theme", "dark");
    expect(themed).toHaveAttribute("data-spacing", "loose");
    expect(inherited).toHaveAttribute("data-spacing", "default");
    expect(inherited).not.toHaveAttribute("data-theme");
  });
});

describe("content primitives", () => {
  it("keeps heading hierarchy semantic while styling it editorially", () => {
    render(
      <Heading level={3} variant="editorial">
        A considered title
      </Heading>,
    );

    const heading = screen.getByRole("heading", {
      level: 3,
      name: "A considered title",
    });
    expect(heading).toHaveClass("type-heading");
    expect(heading).toHaveAttribute("data-variant", "editorial");
  });

  it("provides semantic paragraph variants and a decorative divider", () => {
    const { container } = render(
      <>
        <Text variant="technical">build: ready</Text>
        <Divider />
      </>,
    );

    const text = screen.getByText("build: ready");
    expect(text.tagName).toBe("P");
    expect(text).toHaveAttribute("data-variant", "technical");
    expect(container.querySelector("hr")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("offers an explicit elevated surface treatment", () => {
    render(<Surface variant="elevated">A contained moment</Surface>);

    const surface = screen.getByText("A contained moment");
    expect(surface).toHaveClass("ui-surface");
    expect(surface).toHaveAttribute("data-variant", "elevated");
  });
});

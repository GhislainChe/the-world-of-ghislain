import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import PublicLayout from "@/app/(public)/layout";
import HomePage from "@/app/(public)/page";

describe("temporary homepage", () => {
  it("renders identity and a main landmark", () => {
    render(
      <PublicLayout>
        <HomePage />
      </PublicLayout>,
    );
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "ghislain" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText("I build what people use and feel.").length,
    ).toBeGreaterThanOrEqual(1);
  });
});

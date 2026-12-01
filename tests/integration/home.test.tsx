import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/(public)/page";
describe("temporary homepage", () => {
  it("renders identity and a main landmark", () => {
    render(<HomePage />);
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "ghislain" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("I build what people use and feel."),
    ).toBeInTheDocument();
  });
});

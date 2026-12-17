import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StatusBadge } from "./status-badge";

describe("StatusBadge", () => {
  it("renders the workflow status text", () => {
    render(<StatusBadge status="inprogress" />);
    expect(screen.getByText("inprogress")).toBeInTheDocument();
  });

  it("renders terminal states", () => {
    render(<StatusBadge status="canceled" />);
    expect(screen.getByText("canceled")).toBeInTheDocument();
  });
});

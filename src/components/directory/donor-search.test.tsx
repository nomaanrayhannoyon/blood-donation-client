import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/directory.service", () => ({
  directoryService: { searchDonors: vi.fn() },
}));

import { DonorSearch } from "./donor-search";
import { ApiRequestError } from "@/lib/api";
import { directoryService } from "@/services/directory.service";

// jsdom lacks the pointer-capture APIs Radix Select uses.
Object.defineProperty(Element.prototype, "hasPointerCapture", { value: () => false });
Object.defineProperty(Element.prototype, "setPointerCapture", { value: () => undefined });
Object.defineProperty(Element.prototype, "releasePointerCapture", { value: () => undefined });
Object.defineProperty(Element.prototype, "scrollIntoView", { value: () => undefined });

describe("DonorSearch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(directoryService.searchDonors).mockResolvedValue({
      items: [],
      total: 0,
      page: 1,
      limit: 9,
    });
  });

  it("shows an actionable message when the API base URL is wrong", async () => {
    vi.mocked(directoryService.searchDonors).mockRejectedValue(
      new ApiRequestError(404, "Route /api/users/donors not found")
    );

    render(<DonorSearch />);

    expect(
      await screen.findByText(/endpoint not found.*must include \/api/i)
    ).toBeInTheDocument();
  });

  it("shows an empty state when no donors match", async () => {
    render(<DonorSearch />);

    expect(await screen.findByText("No donors found")).toBeInTheDocument();
  });

  it("loads districts and cascades upazilas, then sends the selected filters", async () => {
    const user = userEvent.setup();
    render(<DonorSearch />);

    const districtTrigger = screen.getByLabelText("District");
    await user.click(districtTrigger);
    await user.click(await screen.findByRole("option", { name: "Dhaka" }));
    expect(districtTrigger).toHaveTextContent("Dhaka");

    const upazilaTrigger = screen.getByLabelText("Upazila");
    expect(upazilaTrigger).toBeEnabled();
    await user.click(upazilaTrigger);
    await user.click(await screen.findByRole("option", { name: "Dhamrai" }));
    expect(upazilaTrigger).toHaveTextContent("Dhamrai");
    expect(screen.queryByRole("option", { name: "Bishwanath" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Search donors" }));

    expect(directoryService.searchDonors).toHaveBeenLastCalledWith({
      page: 1,
      limit: 9,
      district: "Dhaka",
      upazila: "Dhamrai",
    });
  });
});

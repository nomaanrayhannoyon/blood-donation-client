import { describe, expect, it } from "vitest";

import {
  DISTRICTS,
  isValidDistrict,
  isValidUpazilaForDistrict,
  upazilasFor,
} from "./locations";

describe("Bangladesh location data", () => {
  it("contains all 64 districts with upazilas", () => {
    expect(DISTRICTS).toHaveLength(64);
    for (const district of DISTRICTS) {
      expect(upazilasFor(district).length).toBeGreaterThan(0);
      expect(isValidDistrict(district)).toBe(true);
    }
  });

  it("resolves upazilas from the selected district", () => {
    expect(upazilasFor("Dhaka")).toContain("Dhamrai");
    expect(upazilasFor("Sylhet")).toContain("Bishwanath");
    expect(isValidUpazilaForDistrict("Dhamrai", "Dhaka")).toBe(true);
    expect(isValidUpazilaForDistrict("Dhamrai", "Sylhet")).toBe(false);
  });

  it("rejects unknown districts and upazilas", () => {
    expect(isValidDistrict("Atlantis")).toBe(false);
    expect(isValidUpazilaForDistrict("Unknown", "Dhaka")).toBe(false);
  });
});

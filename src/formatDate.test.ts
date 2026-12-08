import { describe, it, expect } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("formats a date as DD-MM-YYYY", () => {
    expect(formatDate(new Date(2026, 11, 8))).toBe("08-12-2026");
  });

  it("pads a single digit month and day", () => {
    expect(formatDate(new Date(2026, 0, 5))).toBe("05-01-2026");
  });
});
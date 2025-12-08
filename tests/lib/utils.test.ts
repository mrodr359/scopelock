import { describe, it, expect } from "vitest";
import { cn, formatCents, dollarsToCents, centsToDollars } from "@/lib/utils";

describe("lib/utils", () => {
  describe("cn", () => {
    it("merges classNames correctly", () => {
      const result = cn("px-2", "py-1", "px-4");
      expect(result).toContain("py-1");
      expect(result).toContain("px-4");
    });

    it("handles conditional classes", () => {
      const active = true;
      const result = cn("base", active && "active", !active && "inactive");
      expect(result).toContain("base");
      expect(result).toContain("active");
    });
  });

  describe("money utilities (CONSTITUTION.md Rule 4)", () => {
    describe("formatCents", () => {
      it("formats cents to USD string", () => {
        expect(formatCents(10000)).toBe("$100.00");
        expect(formatCents(1)).toBe("$0.01");
        expect(formatCents(0)).toBe("$0.00");
      });
    });

    describe("dollarsToCents", () => {
      it("converts dollars to cents", () => {
        expect(dollarsToCents(100)).toBe(10000);
        expect(dollarsToCents(0.01)).toBe(1);
        expect(dollarsToCents(99.99)).toBe(9999);
      });

      it("rounds correctly", () => {
        expect(dollarsToCents(100.005)).toBe(10000);
        expect(dollarsToCents(100.004)).toBe(10000);
      });
    });

    describe("centsToDollars", () => {
      it("converts cents to dollars", () => {
        expect(centsToDollars(10000)).toBe(100);
        expect(centsToDollars(1)).toBe(0.01);
        expect(centsToDollars(0)).toBe(0);
      });
    });
  });
});

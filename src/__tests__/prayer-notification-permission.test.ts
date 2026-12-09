import { describe, expect, it } from "vitest";
import { canSchedulePrayerNotifications } from "@/hooks/usePrayerNotifications";

describe("local prayer alert scheduling", () => {
  it("only schedules alerts after the browser grants notification permission", () => {
    expect(canSchedulePrayerNotifications("granted")).toBe(true);
    expect(canSchedulePrayerNotifications("default")).toBe(false);
    expect(canSchedulePrayerNotifications("denied")).toBe(false);
  });
});
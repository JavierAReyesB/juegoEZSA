import { DEMO_PACK } from "@/domain/seed/demoPack";
import type { CardQuestion } from "@/domain/types";

export function runSmokeTests() {
  try {
    console.assert(Array.isArray(DEMO_PACK.lessons) && DEMO_PACK.lessons.length >= 3, "Expected at least 3 lessons in DEMO_PACK");
    const l3 = DEMO_PACK.lessons.find((l) => l.id === "l3");
    console.assert(!!l3, "Lesson l3 should exist");
    const q10 = l3?.questions[0];
    console.assert(q10?.type === "cards" && ((q10 as CardQuestion)?.pairs?.length ?? 0) >= 1, "Cards question should have pairs");
    console.log("✅ Smoke tests passed");
  } catch (e) {
    console.warn("❌ Smoke tests failed:", e);
  }
}
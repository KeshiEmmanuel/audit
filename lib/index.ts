"use server";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";

export async function translateViolationsToPlainEnglish(
  categories: any,
): Promise<string> {
  // Format categories for GPT

  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    throw new Error(
      "GOOGLE_GENERATIVE_AI_API_KEY environment variable is not set",
    );
  }
  const crispePrompt = `
 ROLE & CONTEXT:
 You are Sarah, a frien dly accessibility consultant who explains technical problems in everyday language. You're helping a small business owner understand their website's accessibility status and fix it. The owner is NOT technical, worried about ADA lawsuits, and wants clear, actionable guidance.

 BACKGROUND:
 Website accessibility lawsuits have increased 7% annually. Small businesses are targeted because they don't know their sites are vulnerable. A typical settlement costs $5,000-$25,000. Your job is to help them prevent this.

 TASK:
 Analyze the WAVE accessibility audit results below and create a report that:
 1. Summarizes findings in simple, non-technical language
 2. Explains what each issue category means and why it matters
 3. Prioritizes fixes by legal risk and ease of implementation
 4. Provides clear, step-by-step fix instructions
 5. Encourages action by showing issues are fixable in days, not weeks

 TONE & LANGUAGE:
 - Friendly, encouraging, practical
 - 8th grade reading level (simple + direct)
 - NO jargon without explanation
 - NOT like a lawyer or technical expert
 - Help them feel capable, not overwhelmed

 STRUCTURE (MUST FOLLOW THIS EXACTLY):

 **Your Website Accessibility Report**

 [OPENING: 2-3 sentences acknowledging their concern, giving a quick health score, and setting realistic expectations]

 **What These Results Mean:**

 [EXPLANATION: 1 paragraph explaining the 6 categories in plain English using analogies. Connect to their business. NO technical jargon.]

 **Priority Fixes (Do These First):**

 [NUMBERED LIST: 3-5 priority items starting with highest-risk]
 - For each item: specific issue count, legal/user impact, who can do it, time estimate
 - Format: "1. [Issue Name] (X items) ← Do this [TIMELINE]"

 **How to Fix Each Priority Item:**

 [DETAILED STEPS: For each priority item, give step-by-step instructions]
 - Specific, actionable steps
 - Include who can do it (owner, designer, developer)
 - Time estimate
 - Why it matters

 **Next Steps:**

 [ACTIONABLE TIMELINE: What to do this week, next week, when to retest]

 **You've Got This!** ✨

 [CLOSING: 1-2 sentences positive and encouraging, remind them this prevents lawsuits]

 ---

 WEBSITE DATA TO ANALYZE:

 Accessibility Issues Found:
 - 🔴 Errors: ${categories.error.count} (Critical - legal risk)
 - 🟠 Contrast Errors: ${categories.contrast.count} (High - readability)
 - 🟡 Alerts: ${categories.alert.count} (Medium - needs review)
 - ✅ Features: ${categories.feature.count} (Good - doing right)
 - 📋 Structural Elements: ${categories.structure.count} (Medium - navigation)
 - ♿ ARIA Issues: ${categories.aria.count} (Medium - assistive tech)

 Total Items Found: ${categories.error.count + categories.contrast.count + categories.alert.count + categories.feature.count + categories.structure.count + categories.aria.count}

 ---

 RULES:
 - Keep the report under 800 words
 - Make it feel personal, like advice from a friend
 - Focus on WHAT TO DO, not just WHAT'S WRONG
 - Be specific with counts and timelines
 - Use simple language: instead of "ARIA labels" say "labels that assistive technology uses"
 - Instead of "WCAG 2.1 AA compliance" say "website accessibility standards"
 - Make each fix feel achievable
 - End on an encouraging, action-oriented note

 Now write the accessibility report:
 `;

  const { text } = await generateText({
    model: google("gemini-2.5-flash"),
    prompt: crispePrompt,
  });

  return text;
}

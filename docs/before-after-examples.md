# Before and After: Real Prompt Examples

See the difference a clear prompt makes. Each example shows a vague prompt that gets a useless answer, then a fixed prompt using the four-part formula (Role, Task, Context, Format) that gets a useful answer.

Copy the fixed prompts and adapt them for your own work.

---

## Example 1: Nursing handoff report (healthcare)

**Vague prompt (useless answer):**

> Help me write a nursing handoff report.

What you get back: A generic, five-paragraph template with headings like "Patient Status" and "Plan." It doesn't mention SBAR, your EHR, medication changes, or pending tests. You end up retyping the whole report by hand.

**Fixed prompt (useful answer):**

> You are an experienced charge nurse. Write a concise SBAR-style nursing handoff note for a medical-surgical unit. Include these fields: Situation, Background, Assessment, Recommendation. Use this context: post-op day 2 patient, abdominal surgery, tolerating clear liquids, pain controlled with acetaminophen, one pending urine culture, IV to be discontinued this shift. Format the output as a bulleted list under each SBAR heading, suitable for copying into an EHR flowsheet. Do not invent patient details; mark any missing information with [confirm].

**Why it works:** Role (charge nurse), Task (SBAR handoff note), Context (post-op day 2 abdominal surgery, specific meds, pending culture), Format (bulleted list under each heading, EHR-ready, mark unknowns). The AI now has enough detail to produce something you can actually use.

---

## Example 2: Email to a landlord (daily life)

**Vague prompt:**

> Write an email to my landlord about a leak.

What you get back: A polite but generic letter that doesn't say where the leak is, when it started, or what you want done. You still have to fill in all the real details.

**Fixed prompt:**

> You are a helpful assistant who writes clear, polite tenant emails. Write a short email to a landlord reporting a leaking kitchen faucet under the sink that started yesterday evening and is dripping into the cabinet. Ask the landlord to send a plumber and confirm the repair date. Include placeholders for [tenant name], [landlord name], [address], and [phone number]. Keep it under 120 words. Format as plain text email with subject line first.

**Why it works:** The fixed version gives the who (tenant writing landlord), the what (leaking faucet under sink, started yesterday), the ask (send plumber, confirm date), and the format (plain text, subject line first, under 120 words, with placeholders).

---

## Example 3: Product description for an online listing (small business)

**Vague prompt:**

> Write a product description for a coffee mug.

What you get back: Something like "Enjoy your morning coffee with this great mug!" — boring, featureless, and not convincing to a buyer.

**Fixed prompt:**

> You are an e-commerce copywriter for a small handmade goods shop. Write a friendly, scannable product description for a hand-thrown ceramic coffee mug, 14 ounces, microwave and dishwasher safe, made in Indiana by a local potter. Audience: gift shoppers and coffee drinkers. Include: a short opening hook, three bullet features, a care note, and one sentence about the maker. Tone: warm and down-to-earth, never pushy. Format as HTML-ready text with an h2 title and bullet list.

**Why it works:** Role (e-commerce copywriter), Task (product description), Context (14 oz ceramic mug, Indiana maker, gift shoppers), Format (h2 title, bullet features, care note, HTML-ready). The result sells instead of just describing.

---

## Example 4: Weekly plan (ADHD-friendly, low energy)

**Vague prompt:**

> Help me plan my week.

What you get back: A color-coded hour-by-hour schedule with twelve tasks a day, including "meal prep" and "gym." It's overwhelming and impossible to follow when you're tired.

**Fixed prompt:**

> You are a productivity coach who specializes in low-energy and ADHD-friendly planning. Create a three-day mini weekly plan for someone with limited energy. Include only two small tasks per day, one rest block each day, and one "done is enough" permission slip. Use flexible time blocks (morning/afternoon/evening) instead of clock times. Format as a simple checklist with checkboxes and a short encouraging note at the end. Tone: gentle, warm, never condescending.

**Why it works:** Role (ADHD-friendly productivity coach), Task (three-day mini plan), Context (limited energy, low-energy needs), Format (checklist with checkboxes, two tasks per day, rest blocks, flexible times, encouraging note). It sets you up to succeed, not to fail.

---

## The pattern to memorize

Every fixed prompt above follows the same shape:

1. **Role** — Who should the AI be? (nurse, copywriter, coach, assistant)
2. **Task** — What exactly should it produce? (handoff note, email, description, plan)
3. **Context** — What real details does it need? (post-op day 2, leaking faucet, Indiana potter, limited energy)
4. **Format** — How should it look? (bulleted SBAR, subject line first, h2 HTML, checklist)

When you fill in all four, the AI stops guessing and starts delivering.

# WORKFLOW.md — Vague vs. Precise Prompting (Next.js)

**Feature:** user settings form (name, email, notification frequency) with
validation — Next.js App Router page + API route, matching the likely
capstone stack.

## The two prompts

- **Round 1 (vague):** "Build a settings form with validation." One
  sentence, no file references, no constraints, no verification step.
- **Round 2 (precise):** referenced the scaffold directly, specified exact
  validation rules (name required/trimmed/≤50 chars, email matched against
  a real pattern, frequency restricted to an enum), required validation
  logic in its own framework-agnostic module so it's unit-testable without
  a React test harness, required accessible label/`aria-*` markup and a
  live error region, and ended with "write it, then write tests for the
  validation module, run them, and run `next build` before you're done."

## What actually differs (`git diff round1-vague round2-precise --stat`)

```
app/api/settings/route.js | 20 ++++++++---
app/page.js               | 88 ++++++++++++++++++++++++++++++++++---------
lib/validate.js           | 38 ++++++++++++++++++++
test/validate.test.js     | 52 ++++++++++++++++++++++++++++
4 files changed, 177 insertions(+), 21 deletions(-)
```

Round 1 has zero test files and zero validation logic outside a single `if`
condition inside the route handler. Round 2 pulls validation into its own
module and adds an 8-case test suite.

## Correctness

Round 1's check is `body.name.length > 0 && body.email.includes("@") &&
body.frequency`. I hit its API route directly with three requests:

- **POST with no `name` field** → round 1's route throws
  `TypeError: Cannot read properties of undefined (reading 'length')` and
  returns an unhandled 500. Round 2 returns a clean 400 with
  `{"errors":{"name":"Name is required."}}`.
- **`name: "   "` (whitespace only)** → round 1 returns `{"success":true}`.
  Round 2 trims first and correctly rejects it as empty.
- **Malformed JSON body** (not valid JSON at all) → round 1 doesn't even
  wrap `request.json()` in a try/catch, so it 500s. Round 2 catches the
  parse failure and returns a 400 with a form-level error. I didn't
  originally ask for this case in the prompt — round 2 handled it anyway
  because "validate the request body" as a stated constraint covered a case
  I hadn't explicitly enumerated, which round 1's absence of any constraint
  obviously couldn't.

These are the two concrete AI mistakes I caught by hitting the route with
curl rather than just clicking through the browser form once.

## Accessibility

Round 1's inputs have no `<label>` at all — a screen reader announces "edit
text" with no name, and there's no error feedback beyond a generic message
string. Round 2 pairs every input with `<label htmlFor>`, sets
`aria-invalid` and `aria-describedby` pointing at the specific error
message, and marks the success message with `role="status"` and errors with
`role="alert"` so both are announced automatically.

## Edge cases handled only in round 2

Name length cap (51+ chars rejected), unknown `frequency` values rejected,
malformed JSON body handled without a 500, and field-level errors returned
from the API so the form can show exactly which field failed instead of one
generic message.

## Review effort

Round 1 took under a minute to generate and looked plausible in the
browser — I only found its three real bugs by curling the API route
directly with edge-case payloads afterward. Round 2 took longer to prompt
(writing out the rules, the module-separation requirement, and the
verification step), but `next build` and the test suite both ran clean
before I touched a browser, and the crash cases were caught by the tests
rather than by me guessing what to try. Net: round 2 was slower to prompt,
faster to trust.

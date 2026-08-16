# WORKFLOW.md — Vague vs. Precise Prompting

**Feature:** a settings form (name, email, notification frequency) with
validation, built as a Next.js page + API route.

## The two prompts

- **Round 1 (vague):** "Build a settings form with validation." One
  sentence, nothing else — no mention of the existing files, no rules for
  what counts as valid, no request to test anything.
- **Round 2 (precise):** told exactly what "valid" means for each field
  (name required and trimmed, real email format, frequency limited to
  daily/weekly/never), asked for the validation logic to live in its own
  file so it could be tested on its own, asked for labels and error
  messages tied to the right input for accessibility, and finished with
  "write it, then write tests for the validation and run them before
  calling it done."

## What I actually tested

I ran both versions locally (`npm run dev`) and tried the same two things
on each: submitting the form completely empty, and submitting a name that
was just spaces with a valid email and frequency picked.

**Empty submit:**
Round 1 shows one line at the top — "Error, please fill out the form
correctly" — no matter which field is actually missing. It doesn't say
whether it's the name, the email, or the frequency that's wrong, so you'd
have to guess. Round 2 shows the specific problem next to the specific
field, e.g. "Name is required." right under the Name box.

**Whitespace-only name (the bug I caught):**
This is the one that actually surprised me. In round 1, typing just a few
spaces into Name, then a real email and a frequency, and hitting Save,
returns **"Settings saved!"** — it treats the spaces as a valid name. I
have a screenshot of this. The reason is round 1's check is just
`name.length > 0`, and spaces count toward length even though there's
nothing meaningful there. Round 2 trims the input before checking it's
non-empty, so the same input correctly gets rejected with "Name is
required." I have a screenshot of that too, run right after, same input.

## Accessibility

Round 1's inputs have no real `<label>` tied to them — just plain text
next to the box. Round 2 uses `<label htmlFor>` matched to each input's
`id`, plus `aria-invalid` and `aria-describedby` so a screen reader would
actually announce which field has a problem, not just that "something" is
wrong.

## Review effort

Round 1 was quick to generate and looked fine until I actually tried
breaking it — I only found both bugs by testing empty and whitespace input
myself, not by reading the code. Round 2 took longer to prompt because I
had to write out the actual rules, but the tests (8/8 passing, ran with
`npm test`) caught the missing-field crash before I even opened the
browser. Prompting round 2 felt slower, but I trusted the result without
having to hunt for bugs myself afterward — round 1 needed just as much of
my own time, spent testing and finding what was broken.
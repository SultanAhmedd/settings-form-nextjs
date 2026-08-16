# Project rules

1. **Validation logic goes in its own framework-agnostic module
   (`lib/validate.js`), never inline in an API route or component.** It
   must be plain, dependency-free JS so it can be unit-tested with
   `node:test` — no jsdom, no React Testing Library, no server — just to
   verify the rules are correct. (Fails review if a route handler contains
   `if` chains checking field contents directly.)

2. **Every form input must have a `<label htmlFor>` bound to its `id`, and
   any validation error must set `aria-invalid` + `aria-describedby` on the
   input.** Success/error messages get `role="status"` / `role="alert"`
   respectively so they're announced. (Fails review if a screen reader
   would hear an unlabeled field.)

3. **String fields are trimmed before being checked for "required."** A
   value of `"   "` is not valid input just because `.length > 0`. (Fails
   review if whitespace-only input passes a required-field check.)

4. **API routes must wrap `request.json()` in a try/catch and return a 400
   on parse failure — never let a malformed body reach an unhandled
   exception.** Before marking a route done, hit it with a request missing
   an expected field entirely and with a non-JSON body; both must return a
   4xx with a field-level (or form-level) message, never a 500.

5. **Before marking a feature done: run the unit tests (`npm test`) AND
   `next build`.** A feature isn't "done" on "it renders in dev" — the
   production build must succeed and the validation tests must pass before
   accepting AI-generated code.

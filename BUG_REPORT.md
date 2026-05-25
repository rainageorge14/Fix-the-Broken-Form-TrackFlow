# BUG REPORT — TrackFlow Form

## Bug #1 — Empty submissions allowed
Root Cause:
validate() was not stopping invalid submissions.

Fix:
Implemented structured validation errors and blocked submission when errors exist.

---

## Bug #2 — Duplicate submissions
Root Cause:
No loading state disabled the button.

Fix:
Added loading state and disabled submit button during API call.

---

## Bug #3 — Form not resetting
Root Cause:
Form state never reset after success.

Fix:
Added setForm(EMPTY_FORM).

---

## Bug #4 — Silent server errors
Root Cause:
catch block swallowed errors.

Fix:
Displayed field-level and general server errors.

---

## Bug #5 — No field error messages
Root Cause:
errors state was not rendered in JSX.

Fix:
Connected errors to field messages and red borders.

---

## Bug #6 — Negative steps accepted
Root Cause:
No validation rule for stepsCount.

Fix:
Added validation for non-negative values.
deployment url : https://fix-the-broken-form-trac-git-044a7f-rainageorge2-1782s-projects.vercel.app/
done

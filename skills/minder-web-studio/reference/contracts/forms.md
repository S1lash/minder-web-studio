# Forms Contract

> Adapted from Modern Web Guidance under Apache-2.0. Minder Web Studio revised the text and examples. [Source revisions and notices](../../../../ATTRIBUTION.md).

Use this for form input, submission and recovery.

## Field and browser behavior

Use native form controls with associated labels and stable IDs for error links. Give
submit and auxiliary buttons explicit types so pressing Enter or opening an auxiliary
control follows the intended path. Mark required fields through the project's semantic
form conventions. Set a mobile keyboard hint when it helps the person anticipate the
next action.

Match the [autocomplete purpose](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete)
to what the field accepts. An identifier for sign-in uses `username`, a reusable credential
uses `current-password`, and a password being created uses `new-password`. Address and
payment fields can use the applicable purpose tokens where the project owns those fields.
Check browser fill and keyboard submission in the changed form. Allow paste and password
manager use. Give a password reveal affordance a clear accessible label and state where it helps.

## Validation

Choose validation timing by when a value can be judged and when feedback helps the person
correct it. For a reliable local check, leaving a completed field may be timely. An already
visible error can clear as soon as the correction is known, provided feedback stays stable
while people type. Verify server-dependent rules on submit and clear those errors when the
server confirms the correction or the message no longer describes the edited value. Follow
the project's validation and announcement conventions.

Accept representation differences that the field's domain defines as equivalent, such as
grouping spaces in an input that explicitly permits them. Preserve what the person entered
when a value is ambiguous and explain how to correct it. Check the server's validation
contract and show consequential normalized values before commitment when the flow requires review.

Associate a message with the affected field and explain the problem and next step. When a
failed submit leaves errors scattered or offscreen, a focusable summary with links can help
people find them. Move focus to the summary after the failed submit, match its messages to the
field messages and preserve input where the project can safely retain it. A short form with
one readily reachable error may need only field feedback unless its design system requires a
summary. Keep both views tied to the same error state when they are used together.

Walk through partial entry, failed submit, keyboard navigation and correction. Check that
users can locate and fix the error without re-entering retained input.
[Baymard](https://baymard.com/research-articles/inline-form-validation) describes timing
trade-offs observed in checkout. [Ontario](https://designsystem.ontario.ca/components/detail/live-validation.html)
documents a blur-based convention. [GOV.UK](https://design-system.service.gov.uk/components/error-summary/)
shows the focus and link behavior of a submission error summary.

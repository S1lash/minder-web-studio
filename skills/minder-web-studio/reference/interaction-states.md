# Interaction States

Use this when a change affects data availability, action eligibility, or recovery. Trace the
states a person can actually reach through the product. Inherit the design system's rest, hover,
focus, and pressed behavior. Use the [accessibility contract](contracts/accessibility.md) for
input and focus behavior and the [forms contract](contracts/forms.md#validation) for form errors.

## Action and recovery

A control's availability, label, visual treatment, and handler should agree. Show what has
started and prevent accidental repetition while it is pending when a repeat would change the
outcome. At completion give feedback grounded in the actual result. Keep consequential
results inspectable after a transient notice disappears.

Let the cost and reversibility of the action determine the safeguard. Direct action with Undo
works when people can find and use it in time and it restores the affected state. Review before
commit helps when the action has material consequences or the person cannot infer the exact
scope. In a bulk flow, review the affected items and verify the committed result. Recheck scope
if selection, permissions or eligibility change between review and execution.

An optimistic update works when provisional state is useful and a failed request can be
reconciled without confusion or harm. Preserve the current value or show pending when the result
depends on confirmation, such as a transfer or permanent deletion. Walk a failure and a retry
when the action can be rejected or delivered more than once.

## Data states

- **Waiting for a first result.** Reserve useful space if the shape is predictable. Use a skeleton
  when it helps orient the user, or simple progress feedback when there is little structure to
  preview. Keep a nearby action's pending status near the action. If new content can move
  a control during use, [test the target during the update](contracts/performance.md#loading-and-responsiveness).
- **Refreshing.** Keep a usable previous result when it is safe to use. Mark stale data when its
  age affects decisions and explain which actions are temporarily unavailable.
- **Empty.** Identify what made it empty. A first-use view may offer creation, a filtered zero
  may offer a filter reset, and a completed queue may need only a quiet completion message.
  Missing permission or a failed request needs an accurate explanation and available next step.
- **Error or partial result.** Keep usable input and results where safe. Locate recovery near
  the affected work and explain what can be retried or corrected. Use [Copy](copy.md) for wording.

When a filter, retry or navigation can overlap requests, preserve the identity of the current
query and selection. Ensure late success or failure affects only its own context. Verify
opposite completion order and the actual eligibility, displayed state and focus.

Use the same product state for controls that edit or display it. Exercise the normal path and
the failure, return, or reversal that could cause the largest realistic error. Verify the effect
on actual selection or records as well as the feedback. An available action needs a working
path and an unavailable action needs an effective guard.

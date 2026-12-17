# Task UX

Use this when the change affects what people notice, understand, choose, do, or resume. Use it
with the relevant mode and contracts. For a passive reading surface, the task may be to find or
understand information.

## Ground the task

Name the audience, its experience with this workflow, the situation that brings someone to it, and
what counts as done. Find the most consequential friction in the current or proposed path.
Ground it in observed behavior, the existing interface, or the brief. Identify assumptions when
those sources leave the friction uncertain. For existing products, inspect established paths,
labels, and shortcuts used by this audience. For greenfield work, start with the relevant task
conventions in comparable products or a documented design-system pattern.

In the existing design plan, record the scenario, likely friction, and one observable check.
For a small change this can fit in the delta. For a consequential decision or a multi-step journey,
include the relevant error, reversal, or return path. Use [Design Decisions](design-decisions.md) when the trade-off is material. The mechanisms below can explain a specific friction and help choose a test.

## Choose the intervention

- **Unfamiliar controls or ambiguous labels.** Reuse conventions from the product and this
  audience's domain (Jakob's heuristic). Use the user's words and label actions by their outcome
  so people can predict what follows (information scent). Preserve expert routes they rely on.
  Give a departure a task-specific reason and walk the first encounter. [Jakob Nielsen](https://www.nngroup.com/articles/end-of-web-design/) · [Information scent](https://www.nngroup.com/articles/information-scent/)
- **Hard-to-compare choices.** Make differences visible at the point of choice. Try meaningful
  grouping, filtering, search, or a safe default according to how people make the decision. Reveal
  specialist settings when that reduces effort and people can still find them. Hick–Hyman studies
  choice reaction under controlled conditions. Usable option count depends on the task, expertise,
  and how readily options can be distinguished. Compare wrong turns and comparison effort before
  removing options or splitting a screen. [Hick](https://journals.sagepub.com/doi/10.1080/17470215208416600) · [Hyman](https://pubmed.ncbi.nlm.nih.gov/13052851/) · [Choice-overload meta-analysis](https://chernev.com/wp-content/uploads/2017/02/ChoiceOverload_JCP_2015.pdf)
- **People see the control and still miss it or hit the adjacent one.** Compare the effective
  hit area, distance and separation in the usual pointer or touch path. Fitts studied the
  speed and accuracy of aimed movement. Enlarge a hit area or move a frequent action when
  that resolves the observed difficulty without making error-prone neighbors easier to hit.
  Exercise representative touch or pointer input and the separate keyboard path.
  [Fitts](https://doi.org/10.1037/h0055392) · [Pointer targets and reflow](contracts/accessibility.md#pointer-targets-and-reflow)
- **The interface makes people remember context.** Keep the selection, prerequisites, prior
  answers, and comparison criteria visible when they matter. Group information by meaning and
  reduce repeated entry. Miller and Cowan studied short-term memory under different conditions.
  Use that evidence to reduce recall demands. Menu and screen density follow the task.
  [Miller](https://doi.org/10.1037/h0043158) · [Cowan](https://pubmed.ncbi.nlm.nih.gov/11515286/) · [GOV.UK question pages](https://design-system.service.gov.uk/patterns/question-pages/)
- **Important signals are missed or unrelated items read as a group.** Focus emphasis on what
  matters in the current activity. Put status, consequences, and recovery next to the affected
  action. Retain a meaningful label when color, motion, sound, or placement changes. Use
  alignment, proximity, and common regions to show true relationships and maintain a coherent
  reading and focus order on narrow layouts. The von Restorff effect concerns distinctiveness
  and recall. Selective attention depends on what people are doing. Gestalt good continuation
  concerns perceptual grouping. Check visibility in the task context and recall only if recall
  matters to the task. [Hunt](https://link.springer.com/content/pdf/10.3758/BF03214414.pdf) · [Simons and Chabris](https://journals.sagepub.com/doi/10.1068/p281059) · [Gestalt review](https://pubmed.ncbi.nlm.nih.gov/22845751/) · [W3C cognitive accessibility](https://www.w3.org/TR/coga-usable/)
- **The flow loses people on error, Back, or interruption.** Show the true state and next action.
  Preserve appropriate input, selection, and position when returning. At consequential actions,
  make scope and results explicit and provide review, correction or undo where feasible. Apply
  the project's data retention and security rules before saving inputs. Put context in a URL
  when someone should be able to reopen or share it and the context is safe to expose there.
  A 2025 meta-analysis
  found a general tendency to resume interrupted tasks (Ovsiankina) and no overall recall advantage
  for unfinished tasks (Zeigarnik). Use actual progress and make resumption voluntary.
  [Ghibellini and Meier](https://doi.org/10.1057/s41599-025-05000-w) · [GOV.UK check answers](https://design-system.service.gov.uk/patterns/check-answers/) · [Nielsen's heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- **The work feels open-ended or slow.** State real scope or prerequisites, cut repeated work,
  and only disclose remaining steps or wait time when that information is meaningful and
  accurate. Use Parkinson's observation to timebox exploration. Real interface deadlines need a
  product reason and applicable accessibility safeguards. [Parkinson](https://msuweb.montclair.edu/~lebelp/ParkinsonsLaw.pdf) · [WCAG timing](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) · [Baymard checkout research](https://baymard.com/research-articles/checkout-flow-average-form-fields)

## Verify

Start from the actual entry or a realistic prior state, with a goal that does not name the UI
control. Walk the changed steps with realistic content. At each important step, check whether
someone can find the relevant cue, predict the result, carry out the action, and recognize the new
state. Exercise the relevant failure, return, or resume path. When focus, choice, or layout changes,
exercise keyboard interaction and the affected viewport where applicable. Apply the existing
[accessibility](contracts/accessibility.md) and [forms](contracts/forms.md) contracts to the
surfaces they govern.

Record the path, observed behavior, and any remaining assumption. Compare the same scenario
against the existing design when available. A browser run can establish that an action works and
its state survives. Static inspection can establish what is present in the code. The walkthrough
can surface likely usability problems. Evidence about what people actually notice, understand, or
complete comes from observing users or from task-level product data. Match the measure to the goal,
such as first correct action, successful completion, backtracking, or successful resumption.
[CHI cognitive walkthrough](https://chi1995.acm.org/proceedings/tutors/jr_bdy.htm) · [GOV.UK usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing#design-the-tasks) · [Google HEART framework](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/)

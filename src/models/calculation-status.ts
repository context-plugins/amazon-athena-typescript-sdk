import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type CalculationStatus = {
  /** The date and time the calculation was submitted for processing. */
  submissionDateTime?: Date;
  /** The date and time the calculation completed processing. */
  completionDateTime?: Date;
  /**
   * The state of the calculation execution. A description of each state follows. CREATING - The
   * calculation is in the process of being created. CREATED - The calculation has been created and
   * is ready to run. QUEUED - The calculation has been queued for processing. RUNNING - The
   * calculation is running. CANCELING - A request to cancel the calculation has been received and
   * the system is working to stop it. CANCELED - The calculation is no longer running as the result
   * of a cancel request. COMPLETED - The calculation has completed without error. FAILED - The
   * calculation failed and is no longer running.
   */
  state?: State;
  /**
   * The reason for the calculation state change (for example, the calculation was canceled because
   * the session was terminated).
   */
  stateChangeReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calculationStatusSchema: Schema<CalculationStatus> = s.object<CalculationStatus>(
  {
    submissionDateTime: s.optional(s.dateTime()),
    completionDateTime: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateSchema)),
    stateChangeReason: s.optional(s.string()),
    _keysMap: {
      submissionDateTime: "SubmissionDateTime",
      completionDateTime: "CompletionDateTime",
      state: "State",
      stateChangeReason: "StateChangeReason",
    },
  },
  { additionalProperties: s.json() },
);

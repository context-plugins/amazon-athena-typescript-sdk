import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of query execution. QUEUED indicates that the query has been submitted to the service,
 * and Athena will execute the query as soon as resources are available. RUNNING indicates that the
 * query is in execution phase. SUCCEEDED indicates that the query completed without errors. FAILED
 * indicates that the query experienced an error and did not complete processing. CANCELLED
 * indicates that a user input interrupted query execution. For queries that experience certain
 * transient errors, the state transitions from RUNNING back to QUEUED. The FAILED state is always
 * terminal with no automatic retr
 */
export const StateAmazonAthenaQueryExecutionsApi = {
  Queued: "QUEUED",
  Running: "RUNNING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
} as const;
export type StateAmazonAthenaQueryExecutionsApi =
  | (typeof StateAmazonAthenaQueryExecutionsApi)[keyof typeof StateAmazonAthenaQueryExecutionsApi]
  | (string & {});

export const stateAmazonAthenaQueryExecutionsApiSchema: EnumSchema<StateAmazonAthenaQueryExecutionsApi> =
  s.enumOf<StateAmazonAthenaQueryExecutionsApi>(StateAmazonAthenaQueryExecutionsApi);

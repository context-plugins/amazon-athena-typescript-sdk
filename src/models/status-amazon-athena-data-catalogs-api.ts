import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the creation or deletion of the data catalog. The LAMBDA, GLUE, and HIVE data
 * catalog types are created synchronously. Their status is either CREATE_COMPLETE or CREATE_FAILED.
 * The FEDERATED data catalog type is created asynchronously. Data catalog creation status:
 * CREATE_IN_PROGRESS: Federated data catalog creation in progress. CREATE_COMPLETE: Data catalog
 * creation complete. CREATE_FAILED: Data catalog could not be created.
 * CREATE_FAILED_CLEANUP_IN_PROGRESS: Federated data catalog creation failed and is being removed.
 * CREATE_FAILED_CLEANUP_COMPLETE: Federated data catalog creati
 */
export const StatusAmazonAthenaDataCatalogsApi = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateComplete: "CREATE_COMPLETE",
  CreateFailed: "CREATE_FAILED",
  CreateFailedCleanupInProgress: "CREATE_FAILED_CLEANUP_IN_PROGRESS",
  CreateFailedCleanupComplete: "CREATE_FAILED_CLEANUP_COMPLETE",
  CreateFailedCleanupFailed: "CREATE_FAILED_CLEANUP_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteComplete: "DELETE_COMPLETE",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAmazonAthenaDataCatalogsApi =
  | (typeof StatusAmazonAthenaDataCatalogsApi)[keyof typeof StatusAmazonAthenaDataCatalogsApi]
  | (string & {});

export const statusAmazonAthenaDataCatalogsApiSchema: EnumSchema<StatusAmazonAthenaDataCatalogsApi> =
  s.enumOf<StatusAmazonAthenaDataCatalogsApi>(StatusAmazonAthenaDataCatalogsApi);

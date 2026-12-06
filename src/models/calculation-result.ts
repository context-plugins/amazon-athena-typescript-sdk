import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CalculationResult = {
  /** The Amazon S3 location of the stdout file for the calculation. */
  stdOutS3Uri?: string;
  /** The Amazon S3 location of the stderr error messages file for the calculation. */
  stdErrorS3Uri?: string;
  /** The Amazon S3 location of the folder for the calculation results. */
  resultS3Uri?: string;
  /** The data format of the calculation result. */
  resultType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calculationResultSchema: Schema<CalculationResult> = s.object<CalculationResult>(
  {
    stdOutS3Uri: s.optional(s.string()),
    stdErrorS3Uri: s.optional(s.string()),
    resultS3Uri: s.optional(s.string()),
    resultType: s.optional(s.string()),
    _keysMap: {
      stdOutS3Uri: "StdOutS3Uri",
      stdErrorS3Uri: "StdErrorS3Uri",
      resultS3Uri: "ResultS3Uri",
      resultType: "ResultType",
    },
  },
  { additionalProperties: s.json() },
);

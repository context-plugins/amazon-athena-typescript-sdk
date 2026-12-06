import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourceDashboardRequest = {
  /** The The Amazon Resource Name (ARN) for a session. */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceDashboardRequestSchema: Schema<GetResourceDashboardRequest> =
  s.object<GetResourceDashboardRequest>(
    {
      resourceArn: s.string(),
      _keysMap: {
        resourceArn: "ResourceARN",
      },
    },
    { additionalProperties: s.json() },
  );

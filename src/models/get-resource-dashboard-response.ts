import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourceDashboardResponse = {
  /** The Live UI/Persistence UI url for a session. */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceDashboardResponseSchema: Schema<GetResourceDashboardResponse> =
  s.object<GetResourceDashboardResponse>(
    {
      url: s.string(),
      _keysMap: {
        url: "Url",
      },
    },
    { additionalProperties: s.json() },
  );

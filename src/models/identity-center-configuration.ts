import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentityCenterConfiguration = {
  /** Specifies whether the workgroup is IAM Identity Center supported. */
  enableIdentityCenter?: boolean;
  /** The IAM Identity Center instance ARN that the workgroup associates to. */
  identityCenterInstanceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityCenterConfigurationSchema: Schema<IdentityCenterConfiguration> =
  s.object<IdentityCenterConfiguration>(
    {
      enableIdentityCenter: s.optional(s.boolean()),
      identityCenterInstanceArn: s.optional(s.string()),
      _keysMap: {
        enableIdentityCenter: "EnableIdentityCenter",
        identityCenterInstanceArn: "IdentityCenterInstanceArn",
      },
    },
    { additionalProperties: s.json() },
  );

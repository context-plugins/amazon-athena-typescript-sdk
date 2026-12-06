import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * A tag key. The tag key length is from 1 to 128 Unicode characters in UTF-8. You can use letters
   * and numbers representable in UTF-8, and the following characters: + - = . _ : / \@. Tag keys
   * are case-sensitive and must be unique per resource.
   */
  key?: string;
  /**
   * A tag value. The tag value length is from 0 to 256 Unicode characters in UTF-8. You can use
   * letters and numbers representable in UTF-8, and the following characters: + - = . _ : / \@. Tag
   * values are case-sensitive.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);

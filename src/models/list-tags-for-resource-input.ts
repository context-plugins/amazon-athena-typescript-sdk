import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceInput = {
  /** Lists the tags for the resource with the specified ARN. */
  resourceArn: string;
  /**
   * The token for the next set of results, or null if there are no additional results for this
   * request, where the request lists the tags for the resource with the specified ARN.
   */
  nextToken?: string;
  /**
   * The maximum number of results to be returned per request that lists the tags for the resource.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceInputSchema: Schema<ListTagsForResourceInput> =
  s.object<ListTagsForResourceInput>(
    {
      resourceArn: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        resourceArn: "ResourceARN",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );

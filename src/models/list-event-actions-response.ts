import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventActionEntrySchema, type EventActionEntry } from "./event-action-entry.js";

export type ListEventActionsResponse = {
  /** The event action objects listed by the request. */
  eventActions?: EventActionEntry[];
  /** The token value retrieved from a previous call to access the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventActionsResponseSchema: Schema<ListEventActionsResponse> =
  s.object<ListEventActionsResponse>(
    {
      eventActions: s.optional(s.array(s.lazy(() => eventActionEntrySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        eventActions: "EventActions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

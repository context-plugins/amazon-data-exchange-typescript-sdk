import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { eventSchema, type Event } from "./event.js";

export type V1EventActionsRequest = {
  action: Action;
  event: Event;
  /** Key-value pairs that you can associate with the event action. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1EventActionsRequestSchema: Schema<V1EventActionsRequest> = s.object<V1EventActionsRequest>(
  {
    action: actionSchema,
    event: eventSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      action: "Action",
      event: "Event",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { eventSchema, type Event } from "./event.js";

export type UpdateEventActionResponse = {
  action?: Action;
  /** The ARN for the event action. */
  arn?: string;
  /** The date and time that the event action was created, in ISO 8601 format. */
  createdAt?: Date;
  event?: Event;
  /** The unique identifier for the event action. */
  id?: string;
  /** The date and time that the event action was last updated, in ISO 8601 format. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEventActionResponseSchema: Schema<UpdateEventActionResponse> =
  s.object<UpdateEventActionResponse>(
    {
      action: s.optional(s.lazy(() => actionSchema)),
      arn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      event: s.optional(s.lazy(() => eventSchema)),
      id: s.optional(s.string()),
      updatedAt: s.optional(s.dateTime()),
      _keysMap: {
        action: "Action",
        arn: "Arn",
        createdAt: "CreatedAt",
        event: "Event",
        id: "Id",
        updatedAt: "UpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );

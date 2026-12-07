import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { eventSchema, type Event } from "./event.js";

export type EventActionEntry = {
  action: Action;
  /** The Amazon Resource Name (ARN) for the event action. */
  arn: string;
  /** The date and time that the event action was created, in ISO 8601 format. */
  createdAt: Date;
  event: Event;
  /** The unique identifier for the event action. */
  id: string;
  /** The date and time that the event action was last updated, in ISO 8601 format. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventActionEntrySchema: Schema<EventActionEntry> = s.object<EventActionEntry>(
  {
    action: actionSchema,
    arn: s.string(),
    createdAt: s.dateTime(),
    event: eventSchema,
    id: s.string(),
    updatedAt: s.dateTime(),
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

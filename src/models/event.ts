import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revisionPublishedSchema, type RevisionPublished } from "./revision-published.js";

export type Event = {
  revisionPublished?: RevisionPublished;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    revisionPublished: s.optional(s.lazy(() => revisionPublishedSchema)),
    _keysMap: {
      revisionPublished: "RevisionPublished",
    },
  },
  { additionalProperties: s.json() },
);

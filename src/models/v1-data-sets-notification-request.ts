import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationDetailsSchema, type NotificationDetails } from "./notification-details.js";
import { scopeDetailsSchema, type ScopeDetails } from "./scope-details.js";

export type V1DataSetsNotificationRequest = {
  scope?: ScopeDetails;
  /**
   * Idempotency key for the notification, this key allows us to deduplicate notifications that are
   * sent in quick succession erroneously.
   */
  clientToken?: string;
  /** Free-form text field for providers to add information about their notifications. */
  comment?: string;
  details?: NotificationDetails;
  /**
   * The type of the notification. Describing the kind of event the notification is alerting you to.
   */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DataSetsNotificationRequestSchema: Schema<V1DataSetsNotificationRequest> =
  s.object<V1DataSetsNotificationRequest>(
    {
      scope: s.optional(s.lazy(() => scopeDetailsSchema)),
      clientToken: s.optional(s.string()),
      comment: s.optional(s.string()),
      details: s.optional(s.lazy(() => notificationDetailsSchema)),
      type: s.string(),
      _keysMap: {
        scope: "Scope",
        clientToken: "ClientToken",
        comment: "Comment",
        details: "Details",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptDataGrantResponse = {
  /** The name of the accepted data grant. */
  name: string;
  /** The Amazon Web Services account ID of the data grant sender. */
  senderPrincipal?: string;
  /** The Amazon Web Services account ID of the data grant receiver. */
  receiverPrincipal: string;
  /** The description of the accepted data grant. */
  description?: string;
  /** The acceptance state of the data grant. */
  acceptanceState: string;
  /** The timestamp of when the data grant was accepted. */
  acceptedAt?: Date;
  /** The timestamp of when access to the associated data set ends. */
  endsAt?: Date;
  /** The distribution scope for the data grant. */
  grantDistributionScope: string;
  /** The ID of the data set associated to the data grant. */
  dataSetId: string;
  /** The ID of the data grant. */
  id: string;
  /** The Amazon Resource Name (ARN) of the accepted data grant. */
  arn: string;
  /** The timestamp of when the data grant was created. */
  createdAt: Date;
  /** The timestamp of when the data grant was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptDataGrantResponseSchema: Schema<AcceptDataGrantResponse> =
  s.object<AcceptDataGrantResponse>(
    {
      name: s.string(),
      senderPrincipal: s.optional(s.string()),
      receiverPrincipal: s.string(),
      description: s.optional(s.string()),
      acceptanceState: s.string(),
      acceptedAt: s.optional(s.dateTime()),
      endsAt: s.optional(s.dateTime()),
      grantDistributionScope: s.string(),
      dataSetId: s.string(),
      id: s.string(),
      arn: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      _keysMap: {
        name: "Name",
        senderPrincipal: "SenderPrincipal",
        receiverPrincipal: "ReceiverPrincipal",
        description: "Description",
        acceptanceState: "AcceptanceState",
        acceptedAt: "AcceptedAt",
        endsAt: "EndsAt",
        grantDistributionScope: "GrantDistributionScope",
        dataSetId: "DataSetId",
        id: "Id",
        arn: "Arn",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );

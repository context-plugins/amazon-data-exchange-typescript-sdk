import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDataGrantResponse = {
  /** The name of the data grant. */
  name: string;
  /** The Amazon Web Services account ID of the data grant sender. */
  senderPrincipal: string;
  /** The Amazon Web Services account ID of the data grant receiver. */
  receiverPrincipal: string;
  /** The description of the data grant. */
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
  /** The ID of the data set used to create the data grant. */
  sourceDataSetId: string;
  /** The ID of the data grant. */
  id: string;
  /** The Amazon Resource Name (ARN) of the data grant. */
  arn: string;
  /** The timestamp of when the data grant was created. */
  createdAt: Date;
  /** The timestamp of when the data grant was last updated. */
  updatedAt: Date;
  /** The tags associated to the data grant. A tag is a key-value pair. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataGrantResponseSchema: Schema<CreateDataGrantResponse> =
  s.object<CreateDataGrantResponse>(
    {
      name: s.string(),
      senderPrincipal: s.string(),
      receiverPrincipal: s.string(),
      description: s.optional(s.string()),
      acceptanceState: s.string(),
      acceptedAt: s.optional(s.dateTime()),
      endsAt: s.optional(s.dateTime()),
      grantDistributionScope: s.string(),
      dataSetId: s.string(),
      sourceDataSetId: s.string(),
      id: s.string(),
      arn: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      tags: s.optional(s.record(s.string(), s.string())),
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
        sourceDataSetId: "SourceDataSetId",
        id: "Id",
        arn: "Arn",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );

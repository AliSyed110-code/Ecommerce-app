import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IAddress extends Document {
  userId: Types.ObjectId;
  fullName?: string;
  phoneNumber?: string;
  addressLine?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  createdAt: Date;
  updatedAt: Date;
}

const addressSchema = new Schema<IAddress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fullName: String,
    phoneNumber: String,
    addressLine: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
  },
  { timestamps: true },
);

const Address: Model<IAddress> = mongoose.model<IAddress>(
  "Address",
  addressSchema,
);
export default Address;

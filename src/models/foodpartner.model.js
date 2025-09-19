import mongoose, { Schema } from "mongoose";

const foodPartnerSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const FoodPartner = mongoose.model('FoodPartner', foodPartnerSchema)
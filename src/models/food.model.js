import mongoose, { Schema } from "mongoose";

const foodSchema = Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },

  video: {
    type: String,
    required: true,
  },
  foodPartner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "FoodPartner",
  },
});

export const Food = mongoose.model("Food", foodSchema);

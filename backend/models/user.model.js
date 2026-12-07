import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
        type: String,
    },
    userName: {
        type: String,
        required: true,
    }
  },
  {
    timestamps: true,
  },
);

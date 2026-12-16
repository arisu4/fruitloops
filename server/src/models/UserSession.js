
import mongoose from "mongoose";

const userSessionSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user_master",
      required: true,
    },

    session_id: {
      type: String,
      required: true,
      unique: true,
    },

    valid_from: {
      type: Date,
      default: Date.now,
    },

    valid_to: {
      type: Date,
      required: true,
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const UserSession = mongoose.model(
  "user_session",
  userSessionSchema
);

export default UserSession;

// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema(
//   {
//     fullName: { type: String, trim: true, maxlength: 100 },
//     username: { type: String, trim: true, unique: true, sparse: true },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//       trim: true,
//     },
//     password: { type: String, required: true, minlength: 8, select: false },
//     role: { type: String, enum: ["user", "admin"], default: "user" },
//     isVerified: { type: Boolean, default: false },
//     verificationToken: String,
//     verificationTokenExpires: Date,
//     resetPasswordToken: String,
//     resetPasswordExpires: Date,
//     lastLogin: Date,
//     loginAttempts: { type: Number, default: 0 },
//     accountLockedUntil: Date,
//     provider: {
//       type: String,
//       enum: ["local", "google", "facebook", "github"],
//       default: "local",
//     },
//     providerId: String,
//     isActive: { type: Boolean, default: true },
//     avatar: { type: String, default: "" },
//   },
//   { timestamps: true }
// );

// const User = mongoose.model("User", userSchema);
// export default User;

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, trim: true, maxlength: 100 },
    username: { type: String, trim: true, unique: true, sparse: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      minlength: 8,
      select: false,
      required: function () {
        return this.provider === "local";
      },
    },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    isVerified: { type: Boolean, default: false },
    verificationToken: String,
    verificationTokenExpires: Date,
    resetPasswordToken: String,
    resetPasswordExpires: Date,
    lastLogin: Date,
    loginAttempts: { type: Number, default: 0 },
    accountLockedUntil: Date,
    provider: {
      type: String,
      enum: ["local", "google", "github"],
      default: "local",
    },
    providerId: String,
    isActive: { type: Boolean, default: true },
    avatar: { type: String, default: "" },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;

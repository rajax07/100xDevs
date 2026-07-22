//Exporting and importing modules
// Modern syntax

import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    username: String,
    password: String
});

export const UserModel = mongoose.model("user", UserSchema);

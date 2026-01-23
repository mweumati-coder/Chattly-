import e from 'express';
import mongose from 'mongoose';

export const UserSchema = new mongoose.Schema(
    {
        email: {
        type: String,
        required: true,
        unique: true,
     },
        fullname: {
        type: String,
        required: true,
        unique: true,
    },
        password: {
        type: String,
        required: true,
     },
        profilepic: {
        type: String,
        default: "",
    },
},
    { timestamps: true }
);

export const User = mongoose.model("User", UserSchema);

export default User;
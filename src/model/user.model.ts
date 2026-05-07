import mongoose, { Schema } from "mongoose";

interface UserSchemaType {
    _id?: mongoose.Types.ObjectId;
    name: string;
    image?: string;
    email: string;
    password?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

const userSchema = new Schema<UserSchemaType>(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
        },
        image: {
            type: String,
        },
    },
    { timestamps: true },
);

// Here we are telling ki if there is already user model in database get it from there else create the model
// As next js is server less function itll try to create the user model again and again for each api request due to hot reloading
// There is a register in mongodb and when we do mongoose.model("User", userSchema) User: UserSchema as a entry is stored in mongodb automatically
// So as next js follow hot reloading it will again try to create User : UserSchema but it already exist so mongo will give error
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;

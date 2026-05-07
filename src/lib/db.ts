// next js is serverless function so when connecting to database we must alway check if there is already a database connection or not
// if we just write mongoose.connect() then during each request this line will also execute so each time new connection is created
// so we must optimise it. We will store the connection when it happens the first time, then cache it or store it and keep reusing it
// this caching is done in global object

import mongoose from "mongoose";

const mongoUrl = process.env.MONGO_URI;

if (!mongoUrl) {
    throw new Error("Mongodb url is not found");
}

// here typescrip is asking for the type of mongoose as there is no mongoose in global as per typescript
// so we will define type for this in types.d.ts file
let cachedConnection = global.mongooseTemp;

// now there can be 3 conditions
// 1. connection hasnt happened
// 2. connection is happineng and as its a promise its in pending state
// 3. connection has already happened

// 1. if the first connection hasnt happened
if (!cachedConnection) {
    cachedConnection = global.mongooseTemp = { connection: null, promise: null };
}

// 3. then connect the database
const connectDB = async () => {
    if (cachedConnection.connection) {
        console.log("cached db connected");
        return cachedConnection.connection;
    }

    // 2.
    if (!cachedConnection.promise) {
        cachedConnection.promise = mongoose.connect(mongoUrl).then((connection) => connection.connection);
        console.log("db connected");
    }

    try {
        cachedConnection.connection = await cachedConnection.promise;
    } catch (error) {
        throw error;
    }

    return cachedConnection.connection;
};

export default connectDB;

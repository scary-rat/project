import { Connection } from "mongoose";

declare global {
    var mongooseTemp: {
        connection: Connection | null;
        promise: Promise<Connection> | null;
    };
}

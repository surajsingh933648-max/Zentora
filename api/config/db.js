import mongoose from "mongoose";

const dbconnect = async () => {
    try {
        const uri = process.env.MONGO_URI;
        if (!uri) {
            throw new Error("MONGO_URI environment variable is not defined");
        }
        const con = await mongoose.connect(uri);
        if (con) {
            console.log(`database connected successfully: ${con.connection.host}`);
        }
    } catch (err) {
        console.error("Database connection failed:", err.message);
        process.exit(1);
    }
};

export default dbconnect;

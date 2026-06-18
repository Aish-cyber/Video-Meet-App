import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";
import cors from "cors";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

// Dynamically fetch port assigned by hosting platform or fallback to 8000
const PORT = process.env.PORT || 8000;
app.set("port", PORT);

app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

const start = async () => {
    app.set("mongo_user");
    
    // Connects locally for now. 
    // Note: Render won't be able to talk to your laptop's local 127.0.0.1 database.
    const connectionDb = await mongoose.connect("mongodb://127.0.0.1:27017/aquameet");

    console.log(`MONGO Connected DB Host: ${connectionDb.connection.host}`);
    
    // Read the dynamic port setting directly
    server.listen(app.get("port"), () => {
        console.log(`SERVER RUNNING ON PORT ${app.get("port")}`);
    });
};

start();
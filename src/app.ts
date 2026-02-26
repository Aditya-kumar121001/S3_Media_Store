import express, { json } from "express";
import dotenv from "dotenv"
import cors from "cors"
dotenv.config();

//Routers
import uploadRouter from "./routes/upload"

const app = express();
app.use(cors())
app.use(express.json())

//routes
app.use("api/upload", uploadRouter)

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
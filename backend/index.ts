import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import connectDB from "./config/dbConnect";
import authRoutes from "./routes/authRoutes";

dotenv.config();

const PORT = process.env.PORT || 8080;
console.log("PORT", PORT);

const app = express();
const corsOption = {
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};
app.use(cors(corsOption));
app.use(express.json());
app.use(bodyParser.json());
app.use(cookieParser());

connectDB();

app.get("/", (req, res) => {
  res.send("API is running!");
});

app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Listening in port ${PORT}`);
});

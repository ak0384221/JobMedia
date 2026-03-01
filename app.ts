import e from "express";
import cors from "cors";
import dotenv from "dotenv";
//imports
const app = e();
dotenv.config({ path: "./.env" });

app.use(e.json());
app.use(e.urlencoded({ extended: true }));
app.use(cors());

export default app;

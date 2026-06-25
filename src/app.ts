import cookieParser from "cookie-parser";
import express, { type Request, type Response } from "express";
import logger from "./middleware/logger";
import { authRoute } from "./modules/auth/auth.route";
import { profileRoute } from "./modules/profiles/profile.route";
import { userRoute } from "./modules/user/user.route";
const app = express();

// middleware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(logger);

// Api end point route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Hello Shipex Server",
  });
});

app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/profiles", profileRoute);

export default app;

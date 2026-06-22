import express, { type Request, type Response } from "express";
const app = express();

// middleware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

// Api end point route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Hello Shipex Server",
  });
});

export default app;

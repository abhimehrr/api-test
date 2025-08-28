import "dotenv/config";

import express, { Request, Response } from "express";

const app = express();
const PORT: number = parseInt(process.env.PORT || "5001", 10);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  return res.status(200).json({
    mode: process.env.NODE_ENV,
    status: process.env.SERVER_STATUS,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});

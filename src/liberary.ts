import express, { NextFunction, Request, Response } from "express";
import server_config from "./config";
import initDB from "./config/db";
import logger from "./middleware/logger";
import { memberRoutes } from "./modules/member/member.routes";
import { bookRouter } from "./modules/book/book.routes";

const app = express();
const port = server_config.port;

// parser
app.use(express.json());

// init DB
initDB();

app.get("/", logger, (req: Request, res: Response) => {
  res.send("📚 Library Management API Running");
});

// ================= MEMBER CRUD =================

app.use("/api/v1/member", memberRoutes);

// ================= BOOK CRUD =================
app.use("/api/v1/books", bookRouter);



// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});

app.listen(port, () => {
  console.log(`📚 Library API running on port ${port}`);
});

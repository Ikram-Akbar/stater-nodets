import express, { Request, Response, NextFunction } from "express";
import initDB, { pool } from "./config/db";
import server_config from "./config";

const app = express();
const port = server_config.port;

/* =====================
   MIDDLEWARES
===================== */
app.use(express.json());

const logger = (req: Request, _res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
};
app.use(logger);

/* =====================
   DB INIT
===================== */
initDB();

/* =====================
   SERVICES
===================== */
const authorService = {
  create: async (name: string, email: string) => {
    const result = await pool.query(
      `INSERT INTO authors(name,email) VALUES($1,$2) RETURNING *`,
      [name, email]
    );
    return result.rows[0];
  },

  findAll: async () => {
    const result = await pool.query(`SELECT * FROM authors`);
    return result.rows;
  },

  findById: async (id: string) => {
    const result = await pool.query(
      `SELECT * FROM authors WHERE id=$1`,
      [id]
    );
    return result.rows[0];
  },

  update: async (id: string, name: string, email: string) => {
    const result = await pool.query(
      `UPDATE authors SET name=$1,email=$2 WHERE id=$3 RETURNING *`,
      [name, email, id]
    );
    return result.rows[0];
  },

  delete: async (id: string) => {
    const check = await pool.query(
      `SELECT COUNT(*) FROM posts WHERE author_id=$1`,
      [id]
    );

    if (Number(check.rows[0].count) > 0) {
      throw new Error("Author has posts. Cannot delete.");
    }

    const result = await pool.query(
      `DELETE FROM authors WHERE id=$1`,
      [id]
    );
    return result.rowCount;
  },
};

const postService = {
  create: async (author_id: number, title: string, content: string) => {
    const result = await pool.query(
      `INSERT INTO posts(author_id,title,content)
       VALUES($1,$2,$3) RETURNING *`,
      [author_id, title, content]
    );
    return result.rows[0];
  },

  findAll: async (limit: number, offset: number) => {
    const result = await pool.query(
      `SELECT * FROM posts ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return result.rows;
  },

  findById: async (id: string) => {
    const result = await pool.query(
      `SELECT * FROM posts WHERE id=$1`,
      [id]
    );
    return result.rows[0];
  },

  findByAuthor: async (authorId: string) => {
    const result = await pool.query(
      `SELECT * FROM posts WHERE author_id=$1`,
      [authorId]
    );
    return result.rows;
  },

  update: async (id: string, title: string, content: string) => {
    const result = await pool.query(
      `UPDATE posts SET title=$1,content=$2 WHERE id=$3 RETURNING *`,
      [title, content, id]
    );
    return result.rows[0];
  },

  publish: async (id: string, value: boolean) => {
    const result = await pool.query(
      `UPDATE posts SET published=$1 WHERE id=$2 RETURNING *`,
      [value, id]
    );
    return result.rows[0];
  },

  delete: async (id: string) => {
    const result = await pool.query(
      `DELETE FROM posts WHERE id=$1`,
      [id]
    );
    return result.rowCount;
  },
};

/* =====================
   CONTROLLERS
===================== */
const authorController = {
  create: async (req: Request, res: Response) => {
    try {
      const { name, email } = req.body;
      const author = await authorService.create(name, email);
      res.status(201).json({ success: true, data: author });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  },

  findAll: async (_req: Request, res: Response) => {
    const authors = await authorService.findAll();
    res.json({ success: true, data: authors });
  },

  findById: async (req: Request, res: Response) => {
    const author = await authorService.findById(req.params.id);
    if (!author)
      return res.status(404).json({ message: "Author not found" });
    res.json({ success: true, data: author });
  },

  update: async (req: Request, res: Response) => {
    try {
      const { name, email } = req.body;
      const author = await authorService.update(
        req.params.id,
        name,
        email
      );
      if (!author)
        return res.status(404).json({ message: "Author not found" });
      res.json({ success: true, data: author });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const deleted = await authorService.delete(req.params.id);
      if (!deleted)
        return res.status(404).json({ message: "Author not found" });
      res.json({ success: true, message: "Author deleted" });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  },
};

const postController = {
  create: async (req: Request, res: Response) => {
    try {
      const { author_id, title, content } = req.body;
      const post = await postService.create(author_id, title, content);
      res.status(201).json({ success: true, data: post });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  },

  findAll: async (req: Request, res: Response) => {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 5);
    const offset = (page - 1) * limit;

    const posts = await postService.findAll(limit, offset);
    res.json({ success: true, page, limit, data: posts });
  },

  findById: async (req: Request, res: Response) => {
    const post = await postService.findById(req.params.id);
    if (!post)
      return res.status(404).json({ message: "Post not found" });
    res.json({ success: true, data: post });
  },

  findByAuthor: async (req: Request, res: Response) => {
    const posts = await postService.findByAuthor(req.params.id);
    res.json({ success: true, data: posts });
  },

  update: async (req: Request, res: Response) => {
    const { title, content } = req.body;
    const post = await postService.update(
      req.params.id,
      title,
      content
    );
    if (!post)
      return res.status(404).json({ message: "Post not found" });
    res.json({ success: true, data: post });
  },

  publish: async (req: Request, res: Response) => {
    const post = await postService.publish(req.params.id, true);
    if (!post)
      return res.status(404).json({ message: "Post not found" });
    res.json({ success: true, message: "Post published", data: post });
  },

  unpublish: async (req: Request, res: Response) => {
    const post = await postService.publish(req.params.id, false);
    if (!post)
      return res.status(404).json({ message: "Post not found" });
    res.json({ success: true, message: "Post unpublished", data: post });
  },

  delete: async (req: Request, res: Response) => {
    const deleted = await postService.delete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Post not found" });
    res.json({ success: true, message: "Post deleted" });
  },
};

/* =====================
   ROUTES
===================== */
app.post("/authors", authorController.create);
app.get("/authors", authorController.findAll);
app.get("/authors/:id", authorController.findById);
app.put("/authors/:id", authorController.update);
app.delete("/authors/:id", authorController.delete);

app.post("/posts", postController.create);
app.get("/posts", postController.findAll);
app.get("/posts/:id", postController.findById);
app.get("/authors/:id/posts", postController.findByAuthor);
app.put("/posts/:id", postController.update);
app.patch("/posts/:id/publish", postController.publish);
app.patch("/posts/:id/unpublish", postController.unpublish);
app.delete("/posts/:id", postController.delete);

/* =====================
   404 HANDLER
===================== */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});

/* =====================
   SERVER
===================== */
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

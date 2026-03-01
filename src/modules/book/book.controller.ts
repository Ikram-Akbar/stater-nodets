import { Request, Response } from "express";

import { bookService } from "./book.service";

export const bookCollection = {
  getAllBooks: async (req: Request, res: Response) => {
    try {
      const result = await bookService.getAllBooks();
      res.json({
        success: true,
        message: "Books retrieved",
        data: result.rows,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
  getSingleBookById: async (req: Request, res: Response) => {
    const id = req.params.id;
    try {
      const result = await bookService.getSingleBookById(id as string);
      if (result.rows.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Book not found" });
      }

      res.json({ success: true, data: result.rows[0] });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
  createNewBook: async (req: Request, res: Response) => {
    const { title, author,price, available } = req.body;

    try {
      const result = await bookService.createNewBook(title, author,price ,available);

      res.status(201).json({
        success: true,
        message: "Book added",
        data: result.rows[0],
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
  updateBookById: async (req: Request, res: Response) => {
    const { title, author, available } = req.body;
    const { id } = req.params;

    try {
      const result = await bookService.updateBookById(
        title,
        author,
        available,
        id as string,
      );

      if (result.rows.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Book not found" });
      }

      res.json({
        success: true,
        message: "Book updated",
        data: result.rows[0],
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
  deleteBookById:  async (req: Request, res: Response) => {
    const {id} = req.params;
  try {
    const result =  await bookService.deleteBookById(id as string);

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }

    res.json({ success: true, message: "Book deleted" });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
} 
};

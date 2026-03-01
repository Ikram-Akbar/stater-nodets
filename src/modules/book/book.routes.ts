import { Request, Response, Router } from "express";
import { bookCollection } from "./book.controller";

const router = Router();

//get all books :
router.get("/", bookCollection.getAllBooks);
//single book :
router.get("/:id", bookCollection.getSingleBookById);
//create a book :
router.post("/", bookCollection.createNewBook);

//update a book by id :
router.put("/:id", bookCollection.updateBookById);

//delete a book by id :
router.delete("/:id", bookCollection.deleteBookById);

export const bookRouter = router;

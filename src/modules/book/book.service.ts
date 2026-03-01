import { pool } from "../../config/db";

const getAllBooks = async () => {
  const res = await pool.query(`SELECT * FROM books`);
  return res;
};
const getSingleBookById = async (id: string) => {
  const res = pool.query(`SELECT * FROM books WHERE id=$1`, [id]);
  return res;
};
const createNewBook = async (
  title: string,
  author: string,
  price: number,
  available: boolean,
) => {
  const res = await pool.query(
    `INSERT INTO books(title, author,price, available)VALUES($1, $2, $3, $4) RETURNING *`,
    [title, author, price, available ?? true],
  );
  return res;
};

const updateBookById = async (
  title: string,
  author: string,
  available: boolean,
  id: string,
) => {
  const res = await pool.query(
    `UPDATE books SET title=$1, author=$2, available=$3 WHERE id=$4 RETURNING *`,
    [title, author, available, id],
  );
  return res;
};

const deleteBookById = async (id: string) => {
  const res = await pool.query(`DELETE FROM books WHERE id=$1`, [id]);
  return res;
};
export const bookService = {
  getAllBooks,
  getSingleBookById,
  createNewBook,
  updateBookById,
  deleteBookById,
};

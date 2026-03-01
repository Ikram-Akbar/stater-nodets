import { pool } from "../../config/db";

const createMember = async (name: string, email: string, password:string) => {
  const res = await pool.query(
    `INSERT INTO members(name, email,password) VALUES($1, $2, $3) RETURNING *`,
    [name, email,password],
  );
  return res;
};
const getMembers = async () => {
  const res = await pool.query(`SELECT * FROM members`);
  return res;
};
const getMemberById = async (id: string) => {
  const res = await pool.query(`SELECT * FROM members WHERE id=$1`, [id]);
  return res;
};

const updateMemberById = async (name: string, email: string, id: string) => {
  const res = await pool.query(
    `UPDATE members SET name=$1, email=$2 WHERE id=$3 RETURNING *`,
    [name, email, id],
  );
  return res;
};

const deleteMemberById = async(id:string)=>{
    const res = await pool.query(`DELETE FROM members WHERE id=$1`,[id]);
    return res;
} 

export const memberService = {
  createMember,
  getMembers,
  getMemberById,
  updateMemberById,
  deleteMemberById
};

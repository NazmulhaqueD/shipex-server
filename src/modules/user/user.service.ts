import { pool } from "../../db";

const getAllUserFromDb = async () => {
  const result = await pool.query(`
        SELECT * FROM users
        `);

  return result;
};

export const userService = { getAllUserFromDb };

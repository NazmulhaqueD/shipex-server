import { pool } from "../../db";
import type { ProfilePayload } from "./profile.interface";

const createProfileIntoDb = async (payload: ProfilePayload) => {
  const { user_id, bio, address, phone, gender } = payload;

  const userData = await pool.query(
    `
    SELECT * FROM users WHERE id=$1
    `,
    [user_id],
  );
  const user = userData.rows[0];

  if (!user) {
    throw new Error("User not found!!");
  }

  const result = await pool.query(
    `
    INSERT INTO profiles(user_id,bio,address,phone,gender,name,email) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *
    `,
    [user_id, bio, address, phone, gender, user.name, user.email],
  );

  return result;
};

export const profileService = {
  createProfileIntoDb,
};

import bcrypt from "bcrypt";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../../config";
import { pool } from "../../db";
import type { IUser } from "../user/user.interface";
import type { IUserPayload } from "./auth.interface";

const userRegisterIntoDb = async (payload: IUserPayload) => {
  const { name, email, password, role } = payload;
  const hashPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users(name,email,password,role) VALUES($1,$2,$3,COALESCE($4,'user')) RETURNING *`,
    [name, email, hashPassword, role],
  );
  delete result.rows[0].password;
  return result;
};

const userLoginIntoDb = async (payload: {
  email: string;
  password: string;
}) => {
  // check user exists or not ?
  const { email, password } = payload;
  const userData = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [email],
  );

  const user: IUser = userData.rows[0];

  if (!user) {
    throw new Error("User not found");
  }

  // check valid password
  const matchPassword = await bcrypt.compare(password, user.password);
  if (!matchPassword) {
    throw new Error("Invalid Password!!");
  }

  // create payload and access token
  const jwtPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    password: user.password,
    role: user.role,
  };
  const accessToken = await jwt.sign(
    jwtPayload,
    config.access_token_secret as string,
    {
      expiresIn: "1d",
    },
  );

  const refreshToken = await jwt.sign(
    jwtPayload,
    config.refresh_token_secret as string,
    {
      expiresIn: "10d",
    },
  );

  return { accessToken, refreshToken };
};

const generateAccessToken = async (token: string) => {
  if (!token) {
    throw new Error("Unauthorized!!");
  }

  const decoded = (await jwt.verify(
    token,
    config.refresh_token_secret as string,
  )) as JwtPayload;

  const userData = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [decoded.email],
  );

  const user = userData.rows[0];
  if (!user) {
    throw new Error("User not found!");
  }

  const jwtPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    password: user.password,
    role: user.role,
  };

  const accessToken = jwt.sign(
    jwtPayload,
    config.access_token_secret as string,
    { expiresIn: "1d" },
  );

  return {accessToken}
};

export const authService = {
  userRegisterIntoDb,
  userLoginIntoDb,
  generateAccessToken,
};

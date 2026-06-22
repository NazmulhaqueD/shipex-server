import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";
import type { UserRole } from "../types";
import sendResponse from "../utility/sendResponse";

const authMiddleware = (...roles: UserRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;

      if (!token) {
        return sendResponse(res, {
          statusCode: 401,
          success: false,
          message: "Unauthorized access !!",
        });
      }

      const decoded = (await jwt.verify(
        token as string,
        config.access_token_secret as string,
      )) as JwtPayload;

      console.log(decoded);

      const userData = await pool.query(
        `
        SELECT * FROM users WHERE email=$1
        `,
        [decoded.email],
      );

      const user = userData.rows[0];

      if (!user) {
        return sendResponse(res, {
          statusCode: 400,
          success: false,
          message: "User not found!!!!",
        });
      }

      req.user = decoded;

      if (roles.length && !roles.includes(user.role)) {
        return sendResponse(res, {
          statusCode: 403,
          success: false,
          message: `${user.role} cannot access this route`,
        });
      }
      next();
    } catch (error) {
      return sendResponse(res, {
        statusCode: 500,
        success: false,
        message: "Invalid server error",
      });
    }
  };
};

export default authMiddleware;

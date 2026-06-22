import type { Request, Response } from "express";
import sendResponse from "../../utility/sendResponse";
import { authService } from "./auth.service";

const userRegister = async (req: Request, res: Response) => {
  try {
    const result = await authService.userRegisterIntoDb(req.body);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "User Registered successfully",
      data: result.rows[0],
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal Server Error",
      error: error,
    });
  }
};

const userLogin = async (req: Request, res: Response) => {
  try {
    const result = await authService.userLoginIntoDb(req.body);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "User Login successfully",
      data: result,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal Server Error",
      error: error,
    });
  }
};

export const authController = {
  userRegister,
  userLogin,
};

import type { Request, Response } from "express";
import sendResponse from "../../utility/sendResponse";
import { userService } from "./user.service";

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUserFromDb();
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Users Retrivede Successfully",
      data: result.rows,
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

export const userController = {
  getAllUsers,
};

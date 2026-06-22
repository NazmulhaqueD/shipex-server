import { Router } from "express";
import authMiddleware from "../../middleware/auth";
import { user_role } from "../../types";
import { userController } from "./user.controller";

type IRole = { user: "user"; agent: "agent"; admin: "admin" };
const router = Router();

router.get(
  "/",
  authMiddleware(user_role.admin, user_role.agent),
  userController.getAllUsers,
);

export const userRoute = router;

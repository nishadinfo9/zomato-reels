import express from "express";
import {
  registerUser,
  loggedInUser,
  loggedOut,
  regisetrFoodPartner,
  loggedInFoodPartner,
  loggedOutFoodPartner
} from "../controllers/user.controller.js";

const router = express.Router();

//user
router.route("/user/register").post(registerUser);
router.route("/user/login").post(loggedInUser);
router.route("/user/logout").post(loggedOut);

//food partner
router.route("/admin/register").post(regisetrFoodPartner);
router.route("/admin/login").post(loggedInFoodPartner);
router.route("/admin/logout").post(loggedOutFoodPartner);

export default router;

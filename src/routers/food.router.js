import express from "express";
import multer from "multer"
import { authFoodPartnerMiddleware, authUserMiddleware } from "../middlewares/auth.middleware.js";
import { createFood, getAllFoods, getFoodById } from "../controllers/food.controller.js";
const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage()
})

/* POST "/user/create" [protected] */
router.route("/user/create").post(authFoodPartnerMiddleware,upload.single("video"), createFood);
router.route("/user/allFood").get(authUserMiddleware,  getAllFoods);
router.route("/user/foodById").get(authUserMiddleware,  getFoodById);

export default router;

import jwt from "jsonwebtoken";
import { FoodPartner } from "../models/foodpartner.model.js";
import { User } from "../models/user.model.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

const authFoodPartnerMiddleware = AsyncHandler(async (req, res, next) => {
  // check token hoo.
  // token na hoo return error.
  // verify token in jwt.
  // token match na hoo return error.
  // find food partner for match token.
  // return finded food partner.

  const foodPartnerToken = req.cookies.foodPartnerToken; //done

  if (!foodPartnerToken) {
    return new ApiError(400, "food partner token does not exist");
  }

  try {
    const decoded = jwt.verify(
      foodPartnerToken,
      process.env.FOOD_PARTNER_TOKEN
    );

    const correctFoodPartner = await FoodPartner.findById(decoded.id);
    req.foodPartner = correctFoodPartner;
    next();
  } catch (err) {
    throw new ApiError(400, "food partner verify unsuccessful");
  }
});

const authUserMiddleware = AsyncHandler(async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    throw new ApiError(400, "user token does not exist");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_TOKEN);

    const correctUser = await User.findById(decoded.id);
    req.user = correctUser;
    next();
  } catch (error) {
    throw new ApiError(401, "user token does not match");
  }
});

export { authFoodPartnerMiddleware, authUserMiddleware };

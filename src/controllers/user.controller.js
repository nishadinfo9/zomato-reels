import { User } from "../models/user.model.js";
import { FoodPartner } from "../models/foodpartner.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiRespons } from "../utils/ApiRespons.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// user authentication
const registerUser = AsyncHandler(async (req, res) => {
  //get data in frontend
  //validation data
  //check user already created account
  //generate jwt token

  const { userName, email, password } = req.body;

  if ([userName, email, password].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "All fields are required");
  }

  const existingUser = await User.findOne({
    email,
  });

  if (existingUser) {
    throw new ApiError(409, "User with email or username already exists");
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    userName: userName.toLowerCase(),
    email,
    password: hashPassword,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_TOKEN);
  res.cookie("token", token);

  const createdUser = await User.findById(user._id).select("-password -token");

  return res
    .status(201)
    .json(new ApiRespons(200, createdUser, "user regisetr successfully"));
});

const loggedInUser = AsyncHandler(async (req, res) => {
  //get data from frontend
  //validation
  //user do do not account create to send message
  //token generate
  //comapre password
  //create user object
  const { email, password } = req.body;
  if (!(email, password)) {
    throw new ApiError(400, "username or email is required");
  }

  const user = await User.findOne({
    email,
  });

  if (!user) {
    throw new ApiError(404, "User does not exist");
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);

  if (!isPasswordMatch) {
    throw new ApiError(401, "Invalid user credentials");
  }

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_TOKEN
  );

  res.cookie("token", token);

  const loggedInUser = await User.findById(user._id).select("-password -token");

  return res
    .status(200)
    .json(new ApiRespons(200, loggedInUser, "User logged In Successfully"));
});

const loggedOut = AsyncHandler((req, res) => {
  // clear cookie
  res.clearCookie("token");
  res.status(200).json(new ApiRespons(200, "user logout successfully"));
});


// food partner authentication

const regisetrFoodPartner = AsyncHandler(async (req, res) => {
  const { fullName, email, password } = req.body;

  if ([fullName, email, password].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "food partner all fields are required");
  }

  const existingfoodPartner = await FoodPartner.findOne({
    email,
  });

  if (existingfoodPartner) {
    throw new ApiError(409, "food partner already exist");
  }

  const hashfoodPartnerPassword = await bcrypt.hash(password, 10);

  const foodPartnerUser = await FoodPartner.create({
    fullName,
    email,
    password: hashfoodPartnerPassword,
  });

  const foodPartnerToken = jwt.sign(
    { id: foodPartnerUser._id },
    process.env.FOOD_PARTNER_TOKEN
  );

  res.cookie("foodPartnerToken", foodPartnerToken);

  const foodPartnerCreated = await FoodPartner.findById(FoodPartner._id).select(
    "-password -foodPartnerToken"
  );

  return res
    .status(201)
    .json(
      new ApiRespons(
        200,
        foodPartnerCreated,
        "food partner registered successfully"
      )
    );
});

const loggedInFoodPartner = AsyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!(email, password)) {
    throw new ApiError(400, "food partner all field are required");
  }

  const foodPartnerUser = await FoodPartner.findOne({ email });

  if (!foodPartnerUser) {
    throw new ApiError(409, "food partner does not exist");
  }

  const isFoodPartnerPasswordMatch = await bcrypt.compare(
    password,
    foodPartnerUser.password
  );

  if (!isFoodPartnerPasswordMatch) {
    throw new ApiError(409, "Invalid food partner credintial");
  }

  const foodPartnerToken = jwt.sign(
    { id: foodPartnerUser._id },
    process.env.FOOD_PARTNER_TOKEN
  );

  res.cookie("foodPartnerToken", foodPartnerToken);

  const foodPartnerCreated = await FoodPartner.findById(
    foodPartnerUser._id
  ).select("-password -foodPartnerToken");

  return res
    .status(201)
    .json(
      new ApiRespons(200, foodPartnerCreated, "food partner login successfully")
    );
});

const loggedOutFoodPartner = AsyncHandler((req, res) => {
  res.clearCookie("foodPartnerToken");

  res.status(200).json(new ApiRespons(200, "food partner logout successfully"));
});

export {
  registerUser,
  loggedInUser,
  loggedOut,
  regisetrFoodPartner,
  loggedInFoodPartner,
  loggedOutFoodPartner,
};

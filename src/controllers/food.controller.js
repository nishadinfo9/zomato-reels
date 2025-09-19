import { Food } from "../models/food.model.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import { uploadFile } from "../services/service.storage.js";
import { v4 as uuidv4 } from "uuid";
import { ApiRespons } from "../utils/ApiRespons.js";
import { ApiError } from "../utils/ApiError.js";

const createFood = AsyncHandler(async (req, res) => {
  const fileUploadResult = await uploadFile(req.file.buffer, uuidv4());

  if (!fileUploadResult) {
     throw new ApiError(400, "upload file faild")
  }

  const foodItem = await Food.create({
    title: req.body.title,
    description: req.body.description,
    video: fileUploadResult.url,
    foodPartner: req.foodPartner._id,
  });

  return res
    .status(200)
    .json(new ApiRespons(201, { food: foodItem }, "food created successfully"));
});

const getAllFoods = AsyncHandler(async(req, res)=>{
  console.log(req.user._id.toString())
  
    const allFood = await Food.find({})
  
    if (!allFood) {
      throw new ApiError(400, "all food does not exits")
    }

  return res.status(200).json(
    new ApiRespons(200, allFood, "get all foods successfully")
  )
})

const getFoodById = AsyncHandler(async(req, res)=>{
  const findFood = await Food.findById(req.user._id)
  console.log(findFood)
  
})
export { createFood, getAllFoods, getFoodById };

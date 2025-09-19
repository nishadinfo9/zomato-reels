import ImageKit from "imagekit";
import dotenv from "dotenv";
dotenv.config();
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_URL_ENDPOINT,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

console.log(process.env.IMAGEKIT_PUBLIC_KEY);

const uploadFile = async (file, fileName) => {
  const respons = await imagekit.upload({
    file: file,
    fileName: fileName,
  });
  return respons; //respons.url
};

export { uploadFile };

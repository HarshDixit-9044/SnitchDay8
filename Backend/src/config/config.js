import dotenv from "dotenv";
dotenv.config();

if(!process.env.MONGO_URI){
    throw new Error("MONGO Uri is not defined in enviroment variables.")
}

if(!process.env.JWT_SECRET){
    throw new Error("JWT Secret is not defined in enviroment variabels.");
}

if(!process.env.GOOGLE_CLIENT_ID){
    throw new Error("Google Client ID is not defined in enviroment variables.");
}

if(!process.env.GOOGLE_CLIENT_SECRET){
    throw new Error("Google Client Secret is not defined in enviroment variables");
}

if(!process.env.IMAGE_PRIVATE_KEY){
    throw new Error("IMAGE_PRIVATE_KEY is not defined in enviroment variabels");
}

export const config ={
    MONGO_URI:process.env.MONGO_URI,
    JWT_SECRET:process.env.JWT_SECRET,
    GOOGLE_CLIENT_ID:process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET:process.env.GOOGLE_CLIENT_SECRET,
    NODE_ENV: process.env.NODE_ENV || "development",
    IMAGE_PRIVATE_KEY:process.env.IMAGE_PRIVATE_KEY
}
import { v2 as cloudinary } from "cloudinary";

// cloudinary config kar rhe hai
cloudinary.config({
    cloud_name: process.env.CLOUDNARY_CLOUD_NAME,
    api_key: process.env.CLOUDNARY_API_KEY,
    api_secret: process.env.CLOUDNARY_API_SECRET,
});

// ab upload on cloudinary function banayen ge
// ye jo file ata hai frontend se iska type Blob hota hai
// aur ye function jo hai eh ek promise return karta hai string type ka and end mai jab file upload ho jata hai tho
// ye url de deta hai cloudinary ka jo ki string type ka hota hai
// per ye file null bhi ho sakta hai kuch error k wajase same with coudinary may upload karne wala promise bhi fail hoke null ho sakta hai

export const uploadOnCloudinary = async (file: Blob | null): Promise<string | null> => {
    if (!file) {
        return null;
    }

    // ye jo blob type hai ye node js ko samaj may nahi ata hai. Isko sirf buffer samajmay ata hai toh ham buffer may convert karenge fir upload

    try {
        // ye jo array buffer hai ye wo file k small chunks ko array may store karta hai
        const arrayBuffer = await file.arrayBuffer();

        // fir ye buffer us chunks ko buffer may convert karta hai
        const buffer = Buffer.from(arrayBuffer);

        // ye jo upload karega wo promise hai, may promise karta hu ki upload kardunga, so jab resolve hoga toh url milega
        return new Promise((resolve, reject) => {
            // ab ham cloudinary pe upload karenge aur usk liye ham configur karenge ki type kya hoga konse folder pe
            // fir ye call back bhi deta hai jismay error ya fir result hota hai
            // error ayega toh ham use reject kardenge
            // nahi toh result ko resolve kar denge agar resolve nahi huwa toh use null kardenge
            const uploadStream = cloudinary.uploader.upload_stream({ resource_type: "auto" }, (error, result) => {
                if (error) {
                    reject(error);
                } else resolve(result?.secure_url ?? null);
            });
            // finally ham file ko upload karenge with help of upladStream.end
            uploadStream.end(buffer);
        });
    } catch (error) {
        console.log(error);
        return null;
    }
};

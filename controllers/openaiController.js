const OpenAI = require("openai");

const openai = new OpenAI();

const fs = require("fs");
const path = require("path");

// const openai = new OpenAI({ 
//     apiKey: process.env.OPENAI_API_KEY 
// });

const generateImage = async (req, res) => {
    const { prompt, size } = req.body;

    const imageSize = 
        size === "small" ? "1024x1024" : size === "medium" ? "1024x1536" : "1536x1024";

    try {
        const response = await openai.images.generate({
            model: "gpt-image-1-mini",
            prompt,
            n: 1,
            size: imageSize,
        });

        const image_base64 = response.data[0].b64_json;
        const image_bytes = Buffer.from(image_base64, "base64");

        const filePath = path.join(__dirname, "..", "image.png");
        fs.writeFileSync(filePath, image_bytes);

        const imageUrl = "http://localhost:5000/image.png";

        // const response = await openai.images.generate({
        //     prompt: "Polar bear on ice skates",
        //     n: 1,
        //     size: "512x512"
        // });

        // const imageUrl = response.data[0].url

        res.status(200).json({
            success: true,
            data: imageUrl
        });
    } catch (error) {
        if (error.response) {
            console.log(error.response.status);
            console.log(error.response.data);
        } else {
            console.log(error.message);
        }

        res.status(400).json({
            success: false,
            error: "The image could not be generated"
        });
    }
};

module.exports = { generateImage };

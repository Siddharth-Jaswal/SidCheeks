import dotenv from "dotenv"
dotenv.config({
    path: "./.env"
})
import app from "./app.js"
import connectDB from "./db/connectDB.js"

const PORT = process.env.PORT || 3000

await connectDB()

app.listen(PORT, () => {
    console.log(`Server listening at http://localhost:${PORT}`);
});

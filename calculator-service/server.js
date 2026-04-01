import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import calcRoutes from "./routes/calcRoutes.js"

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())

app.use("/api/calc", calcRoutes)

const PORT = process.env.PORT || 5001

app.listen(PORT, () => {
    console.log(`Calculator service running on port ${PORT}`)
})
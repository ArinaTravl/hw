import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/calculate", authMiddleware, (req, res) => {
    const { a, b, operation } = req.body

    let result

    switch (operation) {
        case "+":
            result = a + b
            break
        case "-":
            result = a - b
            break
        case "*":
            result = a * b
            break
        case "/":
            if (b === 0) {
                return res.status(400).json({ message: "Division by zero" })
            }
            result = a / b
            break
        default:
            return res.status(400).json({ message: "Invalid operation" })
    }

    res.json({ result })
})

export default router
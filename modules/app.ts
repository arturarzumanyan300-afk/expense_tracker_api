import express from "express"
import swaggerUi from "swagger-ui-express"
import {swaggerSpec} from "./config/swagger"
import authRoutes from "./auth/auth.routes"
import transactionRoutes from "./transaction/transaction.routes"
const app=express()
app.use(express.json())
app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec))
app.use("/auth",authRoutes)
app.use("/transactions",transactionRoutes)


export default app
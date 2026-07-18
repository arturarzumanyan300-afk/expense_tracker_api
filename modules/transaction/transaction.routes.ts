import { authMiddleware } from "../middleware/auth.middleware"
import { validationMiddleware } from "../middleware/validation.middleware"
import * as transactionController from "./transaction.controller"
import Router from "express"
import { createTransactionSchema, updateTransactionSchema } from "./transaction.schema"
const router=Router()

/**
 * @swagger
 * /transactions:
 *   post:
 *     summary: Create transaction
 *     tags:
 *       - Transactions
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *                 example: EXPENSE
 *               amount:
 *                 type: number
 *                 example: 100
 *               category:
 *                 type: string
 *                 example: Food
 *
 *     responses:
 *       201:
 *         description: Transaction created
 */
router.post("/",authMiddleware,validationMiddleware(createTransactionSchema),transactionController.createTransaction)
/**
 * @swagger
 * /transactions:
 *   get:
 *     summary: Get all transactions
 *     tags:
 *       - Transactions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of transactions
 */
router.get("/",authMiddleware,transactionController.getAllTransaction)
router.get("/stats",authMiddleware,transactionController.getTransactionStats)
router.get("/:id",authMiddleware,transactionController.getTransactionById)
router.put("/:id",authMiddleware,validationMiddleware(updateTransactionSchema),transactionController.updateTransaction)
router.delete("/:id",authMiddleware,transactionController.deleteTransaction)

export default router
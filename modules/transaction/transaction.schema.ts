import {z} from "zod"

export const createTransactionSchema=z.object({
type:z
.enum(["INCOME","EXPENSE"]),
amount:z
.number()
.int()
.positive(),
category:z
.string()
.min(1),
description:z
.string()
.optional()
})

export const updateTransactionSchema=z.object({
type:z
.enum(["INCOME","EXPENSE"])
.optional(),
amount:z
.number()
.int()
.optional(),
category:z
.string()
.min(1)

}).partial()

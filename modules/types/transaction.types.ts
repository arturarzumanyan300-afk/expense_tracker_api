import { TransactionType } from "@prisma/client";

export interface CreateTransactionDTO {
    type: "INCOME" | "EXPENSE";
    amount:number;
    category:string;
    description?:string;
}
export interface UpdateTransactionDTO {
    type: "INCOME" | "EXPENSE";
    amount:number;
    category:string;
    description?:string;
}
export interface TransactionFilter{
    page:number;
    limit:number;
    type?:TransactionType;
    category?:string
}
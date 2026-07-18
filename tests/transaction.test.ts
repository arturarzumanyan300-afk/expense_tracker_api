import request  from "supertest";
import { prisma } from "../modules/config/prisma";
import app from "../modules/app";

describe("Auth test",()=>{
    let accessToken:string
    let refreshToken:string
    let transactionId:number
    beforeAll(async()=>{
        await prisma.transaction.deleteMany()

await prisma.user.deleteMany()
    })
    test("should register test",async()=>{
        const res=await request(app)
        .post("/auth/register")
        .send({email:"test@mail.com",password:"1234567"})
        expect(res.status).toBe(201)
        expect(res.body.email).toBe("test@mail.com")
    })
    test("should login test",async()=>{
        const res=await request(app)
        .post("/auth/login")
        .send({email:"test@mail.com",password:"1234567"})
        expect(res.status).toBe(200)
        expect(res.body.accessToken).toBeDefined()
        expect(res.body.refreshToken).toBeDefined()
        accessToken=res.body.accessToken
        refreshToken=res.body.refreshToken
    })
    test("should create transaction",async()=>{
        const res=await request(app)
        .post("/transactions")
        .set("Authorization",`Bearer ${accessToken}`)
        .send({type:"EXPENSE",amount:1000,category:"test",description:"test"})
        expect(res.status).toBe(201)
        expect(res.body.type).toBe("EXPENSE")
        expect(res.body.category).toBe("test")
                transactionId=res.body.id


    })
    test("should get all transactions with pagination",async()=>{
        const res=await request(app)
        .get("/transactions?page=1&limit=5")
        .set("Authorization",`Bearer ${accessToken}`)
        expect(res.status).toBe(200)
        expect(Array.isArray(res.body)).toBe(true);
    })
    test("filter transactions by type", async()=>{

    const res = await request(app)
        .get("/transactions?type=EXPENSE")
        .set("Authorization",`Bearer ${accessToken}`)
 expect(res.status).toBe(200)
 expect(Array.isArray(res.body)).toBe(true)

})
test("filter transactions by category", async()=>{
        const res = await request(app)
        .get("/transactions?category=Food")
        .set("Authorization",`Bearer ${accessToken}`)
     expect(res.status).toBe(200)

})
    test("should get transaction by id",async()=>{
        const res=await request(app)
        .get("/transactions")
        .set("Authorization",`Bearer ${accessToken}`)
        expect(res.status).toBe(200)
        expect(Array.isArray(res.body)).toBe(true)
    })
    test("should update transaction by id",async()=>{
        const res=await request(app)
        .put(`/transactions/${transactionId}`)
        .set("Authorization",`Bearer ${accessToken}`)
        .send({type:"INCOME",amount:1500,category:"Salary",description:"Updated"})
        expect(res.status).toBe(200)
        expect(res.body.type).toBe("INCOME")
        expect(res.body.amount).toBe(1500)
    })
    test("should delete transaction by id",async()=>{
        const res=await request(app)
        .delete(`/transactions/${transactionId}`)
        .set("Authorization",`Bearer ${accessToken}`)
        expect(res.status).toBe(200)
        expect(res.body.message).toBe("Deleted")
    })
    test("get transaction stats", async()=>{
         await request(app)
        .post("/transactions")
        .set("Authorization",`Bearer ${accessToken}`)
        .send({
            type:"INCOME",
            amount:5000,
            category:"Salary"})
        await request(app)
        .post("/transactions")
        .set("Authorization",`Bearer ${accessToken}`)
        .send({
            type:"EXPENSE",
            amount:1000,
            category:"Food"})
       const res = await request(app)
        .get("/transactions/stats")
        .set("Authorization",`Bearer ${accessToken}`)
expect(res.status).toBe(200)
expect(res.body.income).toBe(5000)
expect(res.body.expense).toBe(1000)
 expect(res.body.balance).toBe(4000)

})
})
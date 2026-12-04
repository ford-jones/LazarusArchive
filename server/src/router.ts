import { db } from "./db"
import { FindCursor, WithId, Document } from "mongodb"
import { BlogPost, ChangeLog } from "../types"

import { StatusCodes } from "http-status-codes"
import express from "express"

export const router: express.Router = express.Router()

router.use((req, res, next) => {
    res.append('Access-Control-Allow-Methods', 'GET,POST');
    next();
})

router.get("/getAllPosts", async (req, res): Promise<void> => {
    const database = await db()
    const data = await database.getAll("posts")

    res.status(StatusCodes.OK).json(data)
})

router.get("/getAllChangeLogs", async (req, res): Promise<void> => {
    const database = await db()
    const data = await database.getAll("changeLogs")

    res.status(StatusCodes.OK).json(data)
})

// router.post("/addPost", async (req, res): Promise<void> => {
//     const database = await db()
    
//     const data: BlogPost = req.body
//     const result = await database.addDocument("posts", data)

//     res.status(StatusCodes.OK).json(result)
// })

// router.post("/addChangeLog", async (req, res): Promise<void> => {
//     const database = await db()
    
//     const data: ChangeLog = req.body
//     const result = await database.addDocument("changeLogs", {...data, date: new Date().toISOString()})

//     res.status(StatusCodes.OK).json(result)
// })

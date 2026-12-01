import express, { Request, Response, NextFunction } from "express";
import { pingHandler } from "../../controller/ping.controller";

const pingRouter = express.Router();


pingRouter.get('/ping',pingHandler);

pingRouter.get('/health', (req, res) =>{
    res.status(200).send('OK');
})

export default pingRouter;
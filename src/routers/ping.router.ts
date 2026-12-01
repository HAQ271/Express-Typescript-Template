import express, { Request, Response, NextFunction } from "express";
import { pingHandler } from "../controller/ping.controller";

const pingRouter = express.Router();

function middleware1(req: Request, res: Response, next: NextFunction){
    console.log(middleware1);
    next();
}

function middleware2(req: Request, res: Response, next: NextFunction){
    console.log(middleware2);
    next();
}

// middleware1 ----> middleware2 ----> pingHandler

pingRouter.get('/ping', middleware1, middleware2 , pingHandler);

export default pingRouter;
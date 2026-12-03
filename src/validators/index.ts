import { Request, Response, NextFunction } from "express";
import { z } from "zod";


/* 

@params schema - zod schema to validate the request
@returns - middleware function to validate the request body

*/

export const validateRequestBody = (schema : z.ZodType) => {
    return async (req: Request, res: Response, next: NextFunction ) => {
        try{
            await schema.parseAsync(req.body);
            console.log("Request Body is Valid");
            next();
        }
        catch(error){
            // If the validation Fails
            res.status(400).json({
                message: "Invalid Resquest Body",
                success: false,
                error: error
            });
        }
    }
}



export const validateQueryParams = (schema : z.ZodType) => {
    return async (req: Request, res: Response, next: NextFunction ) => {
        try{
            await schema.parseAsync(req.query);
            console.log("Query Params are Valid");
            next();
        }
        catch(error){
            // If the validation Fails
            res.status(400).json({
                message: "Invalid Resquest Body",
                success: false,
                error: error
            });
        }
    }
}

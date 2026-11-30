import express from 'express';
import {serverConfig} from './config/index';
import { pingHandler } from './controller/ping.controller';
import pingRouter from './routers/ping.router';

const app = express()

// Registering all the Routers and their corresponding routes with out app server object.

app.use(pingRouter);

console.log("Environment Variables Loaded");


app.listen(serverConfig.PORT, () =>{
    console.log(`Server is Running on http://localhost:${serverConfig.PORT}`);
    console.log(`Press Ctrl+C to Stop the Server`);
});


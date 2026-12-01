import express from 'express';
import {serverConfig} from './config/index';
import { pingHandler } from './controller/ping.controller';
import pingRouter from './routers/v1/ping.router';
import v1Router from './routers/v1/index.router';
import v2Router from './routers/v2/index.router';

const app = express()

// Registering all the Routers and their corresponding routes with out app server object.

app.use('/api/v1', v1Router);
app.use('/api/v2', v2Router);


console.log("Environment Variables Loaded");


app.listen(serverConfig.PORT, () =>{
    console.log(`Server is Running on http://localhost:${serverConfig.PORT}`);
    console.log(`Press Ctrl+C to Stop the Server`);
});


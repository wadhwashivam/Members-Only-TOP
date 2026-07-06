import "dotenv/config";

import { ExpressValidator } from "express-validator";
import Express from "express";

import session from "express-session";
import passport from "./config/passport.js";

import path from "node:path";
import { fileURLToPath } from "node:url";

import indexRouter from "./router/indexRouter.js";
import authenticationRouter from "./router/authenticationRouter.js";
import messageRouter from "./router/messageRouter.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = Express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(session({ secret: "cats", resave: false, saveUninitialized: false }));

app.use(passport.session());
app.use(Express.urlencoded( { extended: true }));


app.use("/", indexRouter);
app.use("/", authenticationRouter);
app.use("/messages", messageRouter);

const port = process.env.NODE_PORT;
app.listen(port, (error) => {
    if (error){
        throw error;
    }
    console.log(`Server running on port ${port}`);
})
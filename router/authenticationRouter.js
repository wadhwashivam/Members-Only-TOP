import { Router } from "express";
import * as authencationController from "../controllers/authenticationController.js";

const authenticationRouter = Router();

authenticationRouter.get("/sign-up", authencationController.getSignUp);

authenticationRouter.post("/sign-up", authencationController.validateSignUp, authencationController.postSignUp);

authenticationRouter.get("/log-in", authencationController.getLogin);

authenticationRouter.post("/log-in", authencationController.validateLogin, authencationController.postLogin);

authenticationRouter.post("/log-out", authencationController.postLogout);


export default authenticationRouter;
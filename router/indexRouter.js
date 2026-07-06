import { Router } from "express";
import * as indexController from "../controllers/indexController.js";
const indexRouter = Router();

indexRouter.get("/", indexController.getHomePage);

indexRouter.get("/join", indexController.getJoinClub);

indexRouter.post("/join", indexController.postJoinClub)

indexRouter.get("/admin", indexController.getAdmin);

indexRouter.post("/admin", indexController.postAdmin);

export default indexRouter;
import { Router } from "express";
import * as messageController from "../controllers/messageController.js";

const messageRouter = Router();

messageRouter.get("/create-message", messageController.getCreateMessage);

messageRouter.post("/create-message", messageController.postCreateMessage);

messageRouter.post("/:id/delete", messageController.deleteMessage);


export default messageRouter;

import * as db from "../database/queries.js";

async function getCreateMessage(req,res,next){
    try{
        res.render("messages/messageForm", {
            title: "Create New Message"
        });
    }catch(error){
        next(error);
    }
}

async function postCreateMessage(req,res,next){
    try{
        if (!req.user){
            return res.redirect("/log-in");
        }

        const { title, message } = req.body;
        const userId = req.user.id;
        
        await db.createMessage(title, message, userId);
        
        res.redirect("/");
    }catch(error){
        next(error);
    }
}

async function deleteMessage(req,res,next){
    try{
        if (!req.user || req.user.is_admin !== true){
            return res.redirect("/");
        }

        const messageId = req.params.id;
        await db.deleteMessageById(messageId);

        res.redirect("/");
    }catch(error){
        next(error);
    }
}


export { getCreateMessage, postCreateMessage, deleteMessage }
import * as db from "../database/queries.js";

async function getHomePage(req,res,next){
    try{
        const allMessages = await db.fetchAllMessages();
        res.render("index", {
            title: "HomePage",
            messages: allMessages,
            user: req.user
        });
    }catch(error){
        next(error);
    }
}

async function getJoinClub(req,res,next){
    try{
        res.render("joinClub", {
            title: "Join Club"
        });
    }catch(error){
        next(error);
    }
}

async function postJoinClub(req,res,next){
    try{

        if (!req.user){
            return res.redirect("/log-in");
        }
        const { joinClub } = req.body;
        const userId = req.user.id;
        if (joinClub === "secretcode"){
            await db.updateMembership(userId);
            res.redirect("/");
        } else {
            res.render("joinClub", {
                title: "Join Club"
            });
        }
    }catch(error){
        next(error);
    }
}

async function getAdmin(req,res,next){
    try{
        res.render("adminClub", {
            title: "Admin Access"
        });
    }catch(error){
        next(error);
    }
}

async function postAdmin(req,res,next){
    try{
        if (!req.user){
            return res.redirect("/log-in");
        }

        const { adminCode } = req.body;
        const userId = req.user.id;

        if (adminCode === "supersecretcode"){
            await db.updateAdminStatus(userId);
            res.redirect("/");
        } else{
            res.render("adminClub", {
                title: "Become Admin"
            });
        }

    }catch(error){
        next(error);
    }
}

export { getHomePage, getJoinClub, postJoinClub, getAdmin, postAdmin };

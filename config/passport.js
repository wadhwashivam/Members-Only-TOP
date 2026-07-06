import passport from "passport";
import { Strategy as LocalStrategy} from "passport-local";
import * as db from "../database/queries.js";
import bcrypt from "bcryptjs";

passport.use(
    new LocalStrategy(async (username, password, done) => {
        try{
            const user = await db.getUsersByUsername(username);

            if (!user){
                return done(null, false, { message: "Incorrect Username" });
            }
            const match = await bcrypt.compare(password, user.password);
            if (!match){
                return done(null, false, { message: "Incorrect Password "});
            }

            return done(null, user);
        }catch(error){
            done(error);
        }
    })
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try{
        const user = await db.getUserById(id);
        done(null, user);
    }catch(error){
        done(error);
    }
});

export default passport;


import * as db from "../database/queries.js";
import { body, validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import passport from "passport";

// Validation and Sanitization Array for Sign Up Form
export const validateSignUp = [
    body("firstName").trim().notEmpty().withMessage("First Name is required").escape(),
    body("lastName").trim().notEmpty().withMessage("Last Name is required").escape(),
    body("username").trim().isEmail().notEmpty().withMessage("Username must be a valid email address.").escape(),
    body("password").isLength({ min: 6 }).withMessage("Password must be greater than 6 characters."),
    body("confirmPassword").custom((value, { req }) => {
        if (value !== req.body.password){
            throw new Error("Passwords do not match");
        }
        return true;
    }),
];

// Validation and Sanitization Array for Login Form
export const validateLogin = [
    body("username").trim().isEmail().notEmpty().withMessage("Username must be a valid email address.").escape(),
    body("password").isLength({ min: 6 }).withMessage("Password must be greater than 6 characters.")
];

async function getSignUp(req,res,next){
    try{
        res.render("authentication/signUpForm", {
            title: "Sign-Up Form"
        })
    }catch(error){
        next(error);
    }
};

async function postSignUp(req,res,next){

    const errors = validationResult(req);
    if (!errors.isEmpty()){
        return res.status(400).render("authentication/signUpForm", {
            errors: errors.array(),
            formData: req.body,
        });
    };

    try{
        const { firstName, lastName, username, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.signUpUser(firstName, lastName, username, hashedPassword);

        res.redirect("/log-in");
    }catch(error){
        next(error);
    }
};

async function getLogin(req,res,next){
    try{
        res.render("authentication/logInForm", {
            title: "Log-In Form"
        })
    }catch(error){
        next(error);
    }
};

async function postLogin(req,res,next){

    const errors = validationResult(req);
    if (!errors.isEmpty()){
        return res.status(400).render("authentication/logInForm", {
            title: "Log-In Form",
            errors: errors.array(),
            formData: req.body,
        });
    };

    passport.authenticate("local", (error, user, info) => {
        if (error){
            return next(error);
        }

        if (!user){
            return res.status(401).render("authentication/logInForm", {
                title: "Log-In Form",
                errors: [{ msg: info.message || "Invalid credentials" }],
                formData: req.body
            });
        };

        req.logIn(user, (error) =>{
            if (error){
                return next(error);
            };

            return res.redirect("/");
        });
    })(req,res,next);
};

async function postLogout(req,res,next){
    req.logout((error) => {
        if (error){
            return next(error);
        }
        res.redirect("/");
    });
};

export { getSignUp, postSignUp, getLogin, postLogin, postLogout };
const express = require("express");
const router = express.Router({ mergeParams: true });
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/user.js");

router
    .route("/signup")
    .get(userController.renderSignupform)
    .post(userController.signUp);

router
    .route("/login")
    .get(userController.renderLoginform)
    .post(
    saveRedirectUrl,
     passport.authenticate("local", {failureRedirect: "/login", failureFlash: true,}), userController.logIn);

router.get("/logout", userController.logOut);

module.exports = router;
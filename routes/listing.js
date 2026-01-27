const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");

const listingController = require("../controllers/listing.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({storage })

router
    .route("/")
    .get(listingController.index) //INDEX
    .post(
        isLoggedIn, 
        upload.single('listing[image]'), 
        validateListing, 
        listingController.createListing);  //CREATE

//New route
router.get("/new", isLoggedIn, listingController.renderNewForm);


router
    .route("/:id")
    .put(isLoggedIn, isOwner, upload.single('listing[image]'), validateListing, listingController.updateListing) //UPDATE
    .get(listingController.showListings) //SHOW
    .delete(isLoggedIn, isOwner, listingController.deletetListing); //DELETE

//edit route

router.get("/edit/:id", isLoggedIn, isOwner, listingController.renderEditForm);

module.exports = router;
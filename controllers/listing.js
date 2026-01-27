const Listing = require("../models/listing");
const {listingSchema} = require("../Schema");
const opencage = require('opencage-api-client');
const mapToken = process.env.MAP_TOKEN;

module.exports.index = async (req, res)=>{
    let allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings});
}

module.exports.renderNewForm = (req, res)=>{
    res.render("listings/new.ejs");
}

module.exports.showListings = async(req, res)=>{
    let {id} = req.params;
    let requiredListing = await Listing.findById(id).populate({path: "reviews", populate: {path: "author"}}).populate("owner");
    if(!requiredListing){
        req.flash("error", "Listing does not exist");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", {requiredListing});
}

module.exports.createListing = async(req, res)=>{

    let data = await opencage.geocode({
  q: req.body.listing.location,
  key: mapToken,
});

console.log(data.results[0].geometry);

        let result = listingSchema.validate(req.body);
    if(result.error){
        throw new ExpressError(400, result.error);
    }
    let url = req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);

    const { lat, lng } = data.results[0].geometry;
  newListing.geometry = {
    type: "Point",
    coordinates: [lng, lat],
  };

    newListing.owner = req.user._id; 
    newListing.image = {url, filename};
    let savedListing = await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
}

module.exports.renderEditForm = async (req, res)=>{
    let {id} = req.params;
    if(!id){
        throw new ExpressError();
    }
    let requiredListing = await Listing.findById(id);

    let originalImageUrl = requiredListing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload/", "/upload/w_250,c_fill/")
    res.render("listings/edit.ejs", {requiredListing, originalImageUrl});
}

module.exports.updateListing =  async(req, res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});

    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename};
        await listing.save();
    }
    req.flash("success", "Listing Edited!");
    res.redirect(`/listings/${id}`);
}

module.exports.deletetListing = async(req, res)=>{
    let {id} = req.params;
    if(!id){
        throw new ExpressError();
    }
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
}
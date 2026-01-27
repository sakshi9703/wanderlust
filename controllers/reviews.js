const Listing = require("../models/listing");
const Review = require("../models/review.js");

module.exports.createReview = async(req, res)=>{
    let reqListing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    reqListing.reviews.push(newReview);

    await newReview.save();
    await reqListing.save();
    req.flash("success", "New Review added!");
    res.redirect(`/listings/${reqListing._id}`)
}

module.exports. deleteReview =  async(req, res)=>{
    let {id, reviewId} = req.params;
    console.log(req.method); // should be DELETE
console.log(req.params); // { id: ..., reviewId: ... }


    await Listing.findByIdAndUpdate(id, {$pull: { reviews: { _id: reviewId } }});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review deleted!");
    res.redirect(`/listings/${id}`);
}
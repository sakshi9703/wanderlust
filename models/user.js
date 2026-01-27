const mongoose = require("mongoose");
const {Schema} = mongoose;
const passportlocalmongoose = require("passport-local-mongoose");

const userSchema = new Schema({
    email: {
        type: String,
        required: true
    }
})

userSchema.plugin(passportlocalmongoose);

module.exports = mongoose.model("user", userSchema)
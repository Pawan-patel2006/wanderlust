const mongoose = require("mongoose");
const {Schema} = mongoose;
const passportLocalMongoose = require("passport-local-mongoose");

//console.log("PLM TYPE:", typeof passportLocalMongoose);

const userSchema = new Schema({
  email:{
    type: String,
    required: true,
  },
});

userSchema.plugin(passportLocalMongoose);


module.exports = mongoose.model("User", userSchema);

//Import Mongoose to define User schema and interact with MongoDB
const mongoose = require('mongoose')
const Schema = mongoose.Schema;
// Import passport-local-mongoose to handle password hashing, salting and authentication//
const passportLocalMongooseRaw = require('passport-local-mongoose');


const passportLocalMongoose = 
    typeof passportLocalMongooseRaw === 'function'
    ? passportLocalMongooseRaw
    : passportLocalMongooseRaw.default;

//Define schema for registered Campus Connect users
const UserSchema = new Schema (
    {
        //Unique username for login
        username: {
            type : String, 
            required: true,
            unique: true,
            trim: true
        },
        //User email for login
        email: {
            type : String, 
            required: true,
            trim: true
        },
        //User displayname in UI when logged in
        displayName: {
            type : String, 
            required: true,
            trim: true
        },
    },
    {
        timestamps: true
    }
);

// Adds username, hash, salt, authenticate
UserSchema.plugin(passportLocalMongoose);

//Export 'user' model so routes and app.js can authenticate users
module.exports = mongoose.model('User', UserSchema);
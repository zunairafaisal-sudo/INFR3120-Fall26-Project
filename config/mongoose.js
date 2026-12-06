const mongoose = require('mongoose');

module.exports = function() {
    //Connect to cloud MongoDB database
    const db = mongoose.connect(process.env.MONGODB_URI);

    //Makes routes require to register Mongoose models
    require('../models/event');
    require('../models/user');
    
    return db;
};

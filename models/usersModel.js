const mongoose = require('mongoose');

const userModel = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        maxlength:30
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match:/.+@.+\..+/,
        trim: true
    },
    password:{
        type:String,
        required:true,
        minlength:8
    },
    role:{
        type:String,
        trim: true
    }
})

// L'exportation:
module.exports = mongoose.model('User',userModel);

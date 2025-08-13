const mongoose = require('mongoose');

const tacheModel = new mongoose.Schema({
    titre:{
        type:String,
        required:true
    },
    description:{
        type:String,
    },
    statut:{
        type:String,
        required:true
    },
    priorite:{
        type:Number,
        required:true
    },
    dateCreation:{
        type:Date,
        default:Date.now
    }
})

// L'exportation du modele:
module.exports = mongoose.model('Tache',tacheModel)

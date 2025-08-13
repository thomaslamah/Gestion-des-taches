const mongoose = require('mongoose');

function connectDb(){
    return mongoose.connect(process.env.MONGODB_URL)
    .then(()=> console.log("Connexion réussie !"))
    .catch((err)=> console.log("Echec de connexion avec mongodb !"))
}

module.exports = connectDb;

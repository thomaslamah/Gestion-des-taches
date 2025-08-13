const jwt = require('jsonwebtoken');

const verficationToken = async (req, res, next)=>{
        const autHeader = req.headers.authorization;
        
        if(!autHeader || !autHeader.startsWith('Bearer')){
            return res.status(400).json({error:"Accès non autorisé. Token manquant !"});
        }

        const token = autHeader.split(" ")[1];

        try{
            const decoded = await jwt.verify(token,process.env.JWT_SECRET);
            req.user = decoded;
            next()
        }catch(err){
            res.status(401).json({error:"Token invalide ou expiré !"})
        }
}

// L'exportation:
module.exports = verficationToken;


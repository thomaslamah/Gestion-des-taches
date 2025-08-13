const Tache = require('../models/tachesModel');
const tacheSchema = require('../validateurs/tachesValidateurs');

// Ajouter une tâche:
exports.ajoutTache = async (req,res)=>{
    try{
        const {error} = tacheSchema.validate(req.body);
        if(error){
            return res.status(400).json({error: error.details[0].message})
        }

        const {titre, description, statut, priorite, dateCreation} = req.body;

        const tache = new Tache({titre, description, statut, priorite, dateCreation});
        await tache.save();
        res.status(201).json({
            message:"Tache ajoutée avec succès !",
            tache
        })

    }catch(err){
        res.status(500).json({error:"Erreur de serveur !"})
    }
}

// Affichage de toutes les tâches:
exports.getToutesTaches = async (req, res) => {
  try {
    // 1️⃣ Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // 2️⃣ Filtrage
    const filtre = {};
    if (req.query.statut) {
      filtre.statut = req.query.statut;
    }
    if (req.query.priorite) {
      filtre.priorite = Number(req.query.priorite);
    }

    // 3️⃣ Tri dynamique
    let trier;
    if (req.query.sort && req.query.sort.toLowerCase() === 'priorite') {
      trier = 'priorite';
    } else if (req.query.sort && req.query.sort.toLowerCase() === 'statut') {
      trier = 'statut';
    } else {
      trier = 'dateCreation'; // tri par défaut
    }

    let ordreTri;
    if (req.query.order && req.query.order.toLowerCase() === 'asc') {
      ordreTri = 1; // ordre croissant
    } else {
      ordreTri = -1; // ordre décroissant par défaut
    }

    // 4️⃣ Total des tâches filtrées
    const totalTaches = await Tache.countDocuments(filtre);

    // 5️⃣ Recherche avec filtres, tri, pagination
    const taches = await Tache.find(filtre)
      .sort({ [trier]: ordreTri })
      .skip(skip)
      .limit(limit);

    // 6️⃣ Réponse
    res.status(200).json({
      page,
      limit,
      totalPages: Math.ceil(totalTaches / limit),
      totalTaches,
      trier,
      ordreTri,
      taches,
    });

  } catch (err) {
    res.status(500).json({ error: "Erreur de serveur !" });
  }
};

// affichage d'une tache spécifique:
const mongoose = require('mongoose');

exports.getTacheById = async (req, res) => {
    try {
        const id = req.params.id;

        // Vérifier la validité de l'id MongoDB
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "ID invalide !" });
        }

        const tache = await Tache.findById(id);
        if (!tache) {
            return res.status(404).json({ error: "Tâche non trouvée !" });
        }

        res.status(200).json(tache);
    } catch (err) {
        res.status(500).json({ error: "Erreur serveur !" });
    }
}

// Modifier une taches spécifique:
exports.modifierTache = async (req, res)=>{
    try {
        const {error} = tacheSchema.validate(req.body);
        if(error){
            return res.status(400).json({error: error.details[0].message})
        }

        const tacheModifiee = await Tache.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        
        if(!tacheModifiee) return res.status(404).json({error:"Tache non trouvée !"})

        await tacheModifiee.save()
        res.status(201).json({
            message:"Modification effectuée avec succès !",tacheModifiee
        })

    }catch(err){
        res.status(500).json({error:"Erreur de serveur !"})
    }
}

// Suppression d'une tâche:
exports.supprimerTache = async (req,res)=>{
    try{
        const tacheSupprimee = await Tache.findByIdAndDelete(req.params.id);
        if(!tacheSupprimee){
            return res.status(404).json({error: "Tache non trouvée !"})
        }
        res.status(200).json({message:"Tache supprimée avec succès !"});

    }catch(err){
        res.status(400).json({error:"Id invalide !"})
    }
}
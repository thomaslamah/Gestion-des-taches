const User = require('../models/usersModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userSchema = require('../validateurs/usersValidateurs');

// Ajout d'un utilisateur:
// Ajout d'un utilisateur:
exports.ajoutUser = async (req, res) => {
  try {
    // Validation des données reçues
    const { error } = userSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { username, email, password, role } = req.body;

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Déterminer le rôle : admin seulement si un admin connecté le demande
    let finalRole = "utilisateur";
    if (req.user && req.user.role === "admin" && role === "admin") {
      finalRole = "admin";
    }

    // Création de l'utilisateur
    const user = new User({
      username,
      email,
      password: hashedPassword,
      role: finalRole
    });

    await user.save();

    res.status(201).json({
      message: "Utilisateur ajouté avec succès !",
      user: {
        userId: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    // Gestion erreur doublon email
    if (err.code === 11000 && err.keyValue.email) {
      return res.status(400).json({ error: "Email déjà utilisé !" });
    }
    res.status(500).json({ error: "Erreur de serveur !" });
  }
};



// Affichage des utilisateur:
exports.getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;  // page 1 par défaut
    const limit = parseInt(req.query.limit) || 10; // 10 utilisateurs par page par défaut
    const sautPage = (page - 1) * limit;

    // Tri
    let trier = 'createdAt'; // champ par défaut
    if (req.query.sort && typeof req.query.sort === 'string') {
      const sortValue = req.query.sort.toLowerCase();
      if (['username', 'email', 'role', 'createdAt'].includes(sortValue)) {
        trier = sortValue;
      }
    }

    // Ordre du tri
    let ordreTri = -1; // décroissant par défaut
    if (req.query.order && typeof req.query.order === 'string' && req.query.order.toLowerCase() === 'asc') {
      ordreTri = 1;
    }

    const totalUser = await User.countDocuments();

    const users = await User.find()
      .sort({ [trier]: ordreTri })
      .skip(sautPage)
      .limit(limit);

    res.status(200).json({
      page,
      limit,
      totalPages: Math.ceil(totalUser / limit),
      totalUser,
      trier,
      ordreTri,
      users
    });

  } catch (err) {
    res.status(500).json({ error: "Erreur de serveur !" });
  }
};

// Afficher un utilisateur spécifique:
exports.getUserById = async (req, res)=>{
    try{
        const user = await User.findById(req.params.id);
        if(!user){
            return res.status(404).json({error:"Utilisateur non trouvé !"});
        }
        res.status(200).json({user})
    }catch(err){
        res.status(500).json({error:"Erreur de serveur !"})
    }
}

// Modification d'un utilisateur:
exports.modifierUser = async (req, res) => {
  try {
    // Vérification du droit : utilisateur modifie son propre compte ou admin
    if (req.user.userId !== req.params.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: "Accès refusé." });
    }

    // Validation des données envoyées
    const { error } = userSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    // Mise à jour de l'utilisateur
    const userModifie = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!userModifie)
      return res.status(404).json({ error: "Utilisateur non trouvé !" });

    res.status(200).json({ message: "Utilisateur modifié avec succès !", user: userModifie });
  } catch (err) {
    res.status(400).json({ error: "Id invalide !" });
  }
};


// Suppression d'un utilisateur :
exports.supprimerUser = async (req,res)=>{
    try{
        const userSupprimee = await User.findByIdAndDelete(req.params.id);
        if(!userSupprimee){
            return res.status(404).json({error: "Utilisateur non trouvée !"})
        }
        res.status(200).json({message:"Utilisateur supprimé avec succès !"});

    }catch(err){
        res.status(400).json({error:"Id invalide !"})
    }
}



// Connexion d'un utilisateur:
exports.loginUser = async (req, res)=>{
    try{
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({error:"Email et mot de passe requis !"});
        }

        const user = await User.findOne({ email });
        if(!user){
            return res.status(401).json({error:"Utilisateur non trouvé !"});
        }

        const correspond = await bcrypt.compare(password,user.password);
        if(!correspond){
            return res.status(401).json({error:"Email ou mot de passe incorrect !"})
        }

        const token = jwt.sign(
            {userId:user._id,role:user.role},
            process.env.JWT_SECRET,
            {expiresIn:"2h"}
        )

        res.status(201).json(
            {
            message:"Utilisateur connecté ",
            token,
            user:{
                userId:user._id,
                username:user.username,
                email:user.email,
                role:user.role
            }
        }
        )

    }catch(err){
        res.status(500).json({error:"Erreur de serveur !"})
         console.error("Erreur loginUser :", err);
    }
}


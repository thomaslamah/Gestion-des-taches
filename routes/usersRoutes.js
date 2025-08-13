const express = require('express');
const router = express.Router();
const usersControllers = require('../controllers/usersControllers');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');


//Les CRUD des utilisateurs:
router.post('/users',usersControllers.ajoutUser);
router.post('/login',usersControllers.loginUser)

// Les autres routes:
router.get('/users',/*auth,role,*/usersControllers.getUsers);
router.get('/users/:id'/*,auth,role*/,usersControllers.getUserById);
router.post('/users/:id',auth,usersControllers.modifierUser);
router.delete('/users/:id',auth,role,usersControllers.supprimerUser);

// L'exportation:
module.exports = router;

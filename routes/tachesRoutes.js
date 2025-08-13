const express = require('express');
const router = express.Router();
const tachesControllers = require('../controllers/tachesControllers');
const auth = require('../middlewares/auth');


// Routes pour Les taches:
router.post('/taches',auth, tachesControllers.ajoutTache);
router.get('/taches',tachesControllers.getToutesTaches);
router.get('/taches/:id',tachesControllers.getTacheById);
router.put('/taches/:id',auth,tachesControllers.modifierTache);
router.delete('/taches/:id',auth,tachesControllers.supprimerTache)

// L'exportation du router:
module.exports = router;

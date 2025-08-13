require('dotenv').config()
const express = require('express');
const connectDb = require('./db');
const usersRoutes = require('./routes/usersRoutes');
const tachesRoutes = require('./routes/tachesRoutes');
const logs = require('./middlewares/logs');
const gestionErreurs = require('./middlewares/gestionErreurs');
const helmet = require('helmet');
const cors = require('cors');
const app = express();


//Middlewares :
app.use(express.json());

// Middleware logs:
app.use(logs);

// Utilisation de Helmet:
app.use(helmet());

// Utilisation de cors:
app.use(cors());

// La connexion avec mongodb:
connectDb();

// Les routes:
app.use('/api',usersRoutes);
app.use('/api',tachesRoutes)


// Middleware gestion des erreurs:
app.use(gestionErreurs);

// Lancement du serveur:
app.listen(process.env.PORT,()=>{
    console.log(`Serveur lancé sur le port ${process.env.PORT}` );
})





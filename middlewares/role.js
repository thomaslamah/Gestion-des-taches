
const roleAuthorization = (req, res, next) => {
  if (!req.user || !req.user.role) {
    return res.status(403).json({ error: "Accès refusé. Rôle manquant." });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: "Accès refusé. Rôle admin requis." });
  }

  next();
};

module.exports = roleAuthorization;

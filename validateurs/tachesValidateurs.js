const Joi = require('joi');

const tacheSchema = Joi.object({
  titre: Joi.string()
    .min(3)
    .max(100)
    .required(),

  description: Joi.string()
    .max(500)
    .allow(''),

  statut: Joi.string()
    .valid('à faire', 'en cours', 'terminée', 'annulée')
    .default('à faire'),

  priorite: Joi.number()
    .integer()
    .min(1)
    .max(3)
    .default(2), // moyenne par défaut
});

module.exports = tacheSchema;

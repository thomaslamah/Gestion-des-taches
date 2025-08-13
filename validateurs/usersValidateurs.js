const Joi = require('joi');

const userSchema = Joi.object({
    username: Joi.string()
        .max(30)
        .required()
        .messages({
            'string.max': "Le nom d'utilisateur ne doit pas dépasser 30 caractères !",
            'any.required': "Nom d'utilisateur obligatoire !"
        }),

    email: Joi.string()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
            'string.email': "Email invalide !",
            'any.required': "Email requis !"
        }),

    password: Joi.string()
        .min(8)
        .required()
        .messages({
            'string.min': "Mot de passe trop court !",
            'any.required': "Mot de passe requis !"
        }),

    role: Joi.string()
        .min(4)
        .max(15)
        .messages({
            'string.min': "Rôle trop court !",
            'string.max': "Rôle trop long (maximum 15 caractères) !"
        })
});

module.exports = userSchema;

const Joi = require("joi");

const propietarioSchema = Joi.object({
  nombre: Joi.string().required(),
  apellido: Joi.string().required(),
  telefono: Joi.string().required(),
  email: Joi.string().email(),
});

module.exports = propietarioSchema;

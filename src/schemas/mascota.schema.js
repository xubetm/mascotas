const Joi = require("joi");

const mascotaSchema = Joi.object({
  nombre: Joi.string().required(),
  fecha_de_nacimiento: Joi.date().required(),
  tipo: Joi.valid("perro", "gato", "roedor", "reptil", "pajaro").required(),
  propietario: Joi.string().hex().length(24).required(),
});

module.exports = mascotaSchema;

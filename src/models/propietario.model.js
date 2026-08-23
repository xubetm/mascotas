const mongoose = require("mongoose");

const propietarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  apellido: {
    type: String,
    required: true,
  },
  email: {
    type: String,
  },
  telefono: {
    type: String,
    required: true,
  },
});

propietarioSchema.virtual("mascotas", {
  ref: "Mascota",
  localField: "_id",
  foreignField: "propietario",
});

propietarioSchema.set("toJSON", { virtuals: true });

const Propietario = mongoose.model("Propietario", propietarioSchema);

module.exports = Propietario;

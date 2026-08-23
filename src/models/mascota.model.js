const mongoose = require("mongoose");

const mascotaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  fecha_de_nacimiento: {
    type: Date,
    required: true,
  },
  tipo: {
    type: String,
    required: true,
    enum: ["perro", "gato", "roedor", "reptil", "pajaro"],
  },
  propietario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Propietario",
    required: true,
  },
});

const Mascota = mongoose.model("Mascota", mascotaSchema);

module.exports = Mascota;

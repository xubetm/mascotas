const express = require("express");
const router = express.Router();
const Mascota = require("../models/mascota.model");
const mascotaSchema = require("../schemas/mascota.schema");

//OBTENER TODAS LAS MASCOTAS DE LA BBDD:
router.get("/mascotas", async (req, res) => {
  try {
    const consulta_mascotas = await Mascota.find().populate("propietario");
    res.status(200).json(consulta_mascotas);
  } catch (error) {
    res.status(500).json(error);
  }
});

//OBTENER LISTADO DE ROEDORES DE LA BBDD:
router.get("/mascotas/roedores", async (req, res) => {
  try {
    const listado_roedores = await Mascota.find({ tipo: "roedor" }).populate(
      "propietario",
    );
    res.status(200).json(listado_roedores);
  } catch (error) {
    res.status(500).json(error);
  }
});

//OBTENER UNA MASCOTA DE LA BBDD POR ID:
router.get("/mascotas/:id", async (req, res) => {
  try {
    const consulta_idmascota = await Mascota.findById(req.params.id).populate(
      "propietario",
    );
    if (consulta_idmascota) {
      res.status(200).json(consulta_idmascota);
    } else {
      res.status(404).json({ error: "El id no corresponde a ninguna mascota" });
    }
  } catch (error) {
    if (error.name === "CastError") {
      res.status(400).json({ error: "El formato del id es incorrecto" });
    } else {
      res.status(500).json(error);
    }
  }
});

// INTRODUCIR NUEVA MASCOTA:
router.post("/mascotas", async (req, res) => {
  try {
    const { error } = mascotaSchema.validate(req.body);
    if (error) {
      return res
        .status(400)
        .json({ error: "Los datos introducidos no son válidos" });
    }
    const nueva_mascota = await Mascota.create(req.body);
    res.status(201).json(nueva_mascota);
  } catch (error) {
    res.status(500).json({ error: "Error al guardar datos" });
  }
});

// MODIFICAR DATOS MASCOTAS POR ID:
router.put("/mascotas/:id", async (req, res) => {
  try {
    const { error } = mascotaSchema.validate(req.body);
    if (error) {
      return res
        .status(400)
        .json({ error: "Los datos introducidos son incorrectos" });
    }
    const modificar_mascota = await Mascota.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    if (modificar_mascota) {
      res.status(200).json(modificar_mascota);
    } else {
      res.status(404).json({
        error: "Los datos introducidos no pertenecen a ninguna mascota",
      });
    }
  } catch (error) {
    if (error.name === "CastError") {
      res.status(400).json({
        error: "Los datos introducidos no están en el formato correcto",
      });
    } else {
      res.status(500).json({ error: "Los datos no se han podido modificar" });
    }
  }
});

// ELIMINAR MASCOTAS POR ID:
router.delete("/mascotas/:id", async (req, res) => {
  try {
    const mascota_eliminada = await Mascota.findByIdAndDelete(req.params.id);
    if (mascota_eliminada) {
      res.status(200).json("Mascota eliminada correctamente");
    } else {
      res.status(404).json({
        error: "Los datos introducidos no pertenecen a ninguna mascota",
      });
    }
  } catch (error) {
    if (error.name === "CastError") {
      res.status(400).json({
        error: "Los datos introducidos no tienen el formato correcto",
      });
    } else {
      res.status(500).json({ error: "Los datos no se han podido eliminar" });
    }
  }
});

module.exports = router;

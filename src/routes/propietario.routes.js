const express = require("express");
const router = express.Router();
const Propietario = require("../models/propietario.model");
const mascotaSchema = require("../schemas/mascota.schema");
const Mascota = require("../models/mascota.model");

//OBTENER TODOS LOS PROPIETARIOS DE LA BBDD:
router.get("/propietarios", async (req, res) => {
  try {
    const consulta_propietarios = await Propietario.find().populate("mascotas");
    res.status(200).json(consulta_propietarios);
  } catch (error) {
    res.status(500).json(error);
  }
});

//OBTENER TODOS LOS PROPIETARIOS DE GATOS DE LA BBDD:
router.get("/propietarios/gatos", async (req, res) => {
  try {
    const gatos = await Mascota.find({
      tipo: "gato",
    }).populate("propietario");
    const listado_propietarios_gatos = gatos.map((gato) => gato.propietario);
    console.log(listado_propietarios_gatos);
    res.status(200).json(listado_propietarios_gatos);
  } catch (error) {
    res.status(500).json(error);
  }
});

//OBTENER PROPIETARIO DE LA BBDD POR ID:
router.get("/propietarios/:id", async (req, res) => {
  try {
    const consulta_propietario_por_id = await Propietario.findById(
      req.params.id,
    );
    if (consulta_propietario_por_id) {
      res.status(200).json(consulta_propietario_por_id);
    } else {
      res.status(404).json({ error: "Usuario no encontrado" });
    }
  } catch (error) {
    if (error.name === "CastError") {
      res.status(400).json({
        error: "Los datos introducidos no tienen el formato correcto",
      });
    } else {
      res.status(500).json({ error: "Error al obtener los datos" });
    }
  }
});

//CREAR NUEVO PROPIETARIO:
router.post("/propietarios", async (req, res) => {
  try {
    const { error } = propietarioSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: "Datos introducidos incorrectos" });
    }
    const nuevo_propietario = await Propietario.create(req.body);
    res.status(201).json(nuevo_propietario);
  } catch (error) {
    res.status(500).json({ error: "Error al guardar datos" });
  }
});

//MODIFICAR DATOS PROPIETARIO POR ID:
router.put("/propietarios/:id", async (req, res) => {
  try {
    const { error } = propietarioSchema.validate(req.body);
    if (error) {
      return res
        .status(400)
        .json({ error: "Los datos introducidos son incorrectos" });
    }
    const propietario_modificado = await Propietario.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    if (propietario_modificado) {
      res.status(200).json(propietario_modificado);
    } else {
      res.status(404).json({ error: "Este id no pertenece a ningún usuario" });
    }
  } catch (error) {
    if (error.name === "CastError") {
      res
        .status(400)
        .json({ error: "Los datos no tienen el formato correcto." });
    } else {
      res.status(500).json({ error: "Los datos no se han podido modificar" });
    }
  }
});

//ELIMINAR UN PROPIETARIO POR ID:
router.delete("/propietarios/:id", async (req, res) => {
  try {
    const propietario_eliminado = await Propietario.findByIdAndDelete(
      req.params.id,
    );
    if (propietario_eliminado) {
      res.status(200).json(propietario_eliminado);
    } else {
      res.status(404).json({ error: "Usuario no encontrado" });
    }
  } catch (error) {
    if (error.name === "CastError") {
      res.status(400).json({
        error: "Los datos introducidos no tienen el formato correcto",
      });
    } else {
      res.status(500).json({ error: "No se ha podido eliminar al usuario" });
    }
  }
});

module.exports = router;

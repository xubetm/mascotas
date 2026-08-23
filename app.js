const express = require("express");
const app = express();
const mongoose = require("mongoose");
require("dotenv").config();
const propietarioRoutes = require("./src/routes/propietario.routes");
const mascotasRoutes = require("./src/routes/mascota.routes");

app.use(express.json());
app.use(propietarioRoutes);
app.use(mascotasRoutes);

app.get("/", (req, res) => {
  res.send("API de mascotas funcionando");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("conexión realizada correctamente");
    app.listen(3000, () => {
      console.log("Servidor escuchando en puerto 3000");
    });
  })
  .catch((error) => {
    console.log(error);
  });

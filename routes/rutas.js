const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.render("mostrarDatos");
});

router.get("/ventas", (req, res) => {
    res.send("Sección de Ventas");
});

router.get("/rutas", (req, res) => {
    res.send("Sección de Rutas");
});

module.exports = router;
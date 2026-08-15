const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();

const controller = require("../Controllers/EmpleadoController.js");

router.get("/Empleados/Get", controller.get);
router.get("/Empleados/Get/:nombre", controller.getByName);
router.post("/Empleados/Post", controller.post);
router.put("/Empleados/Put/:_id", controller.put);
router.delete("/Empleados/Delete/:_id", controller.delete);
module.exports = router;
const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();

const controller = require("../Controllers/LibroController.js");

router.get("/Libros/Get", controller.get);
router.get("/Libros/Get/:titulo", controller.getByName);
router.post("/Libros/Post", controller.post);
router.put("/Libros/Put/:_id", controller.put);
router.delete("/Libros/Delete/:_id", controller.delete);
module.exports = router;
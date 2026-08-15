const { Schema, model } = require("mongoose");

const categoriaSchema = new Schema({
  categoria: { type: String, required: true, unique: true, maxlength: 50 }
});

module.exports = model("Categoria", categoriaSchema);
const { Schema, model } = require("mongoose");

const libroSchema = new Schema({
  isbn: { type: String, required: true, unique: true, maxlength: 20 },
  titulo: { type: String, required: true },
  autor: {
    nombre: { type: String },
    apellido: { type: String }
  },
  stock: { type: Number, required: true },
  disponible: { type: Boolean, required: true },
  precio: { type: Number, required: true },
  fechaRegistro: { type: Date, default: Date.now },
  categorias: [{ type: Schema.Types.ObjectId, ref: "Categoria" }]
});

module.exports = model("Libro", libroSchema);
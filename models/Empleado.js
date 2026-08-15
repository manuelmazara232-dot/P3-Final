const { Schema, model } = require("mongoose");

const empleadoSchema = new Schema({
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  activo: { type: Boolean, required: true },
  salario: { type: Number, required: true },
  fechaContratacion: { type: Date, default: Date.now }
});

module.exports = model("Empleado", empleadoSchema);
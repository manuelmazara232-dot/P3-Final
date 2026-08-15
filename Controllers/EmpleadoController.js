const mongoose = require("mongoose")
const Empleado = require("../models/Empleado")


function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}


exports.get = async (req, res) => {
    try {
        var Empleados = await Empleado.find();
        res.json(Empleados);
    } catch (error) {
        console.log(error);
    }}

    
    exports.getByName  = async (req,res) => {
    var nombre = req.params.nombre;
        try {
            var nombreFiltrado = escaparRegex(nombre);
            const Empleados = await Empleado.find({
                nombre: { $regex: nombreFiltrado, $options: "i" }
            });
            res.json(Empleados);
         } catch (error) {
            console.log(error)
        }
    }
    
    exports.post = async (req,res) =>{
    try {
        var EmpleadoAgregado =  new Empleado(req.body);
        var saveEmpleado = await EmpleadoAgregado.save();
        res.status(201).json(saveEmpleado);
    } catch (error) {
        console.log(error)
    }
    
    }
exports.put = async (req, res) => {
    try {
        const idToModify = req.params._id;
        var newEmpleado = req.body;

        const modifiedEmpleado = await Empleado.findByIdAndUpdate(
            idToModify, 
            { $set: newEmpleado },  
            { new: true, runValidators: true }
        );
         
        if (!modifiedEmpleado) {
            res.status(404).json({ error: "Empleado no encontrado" });
            return;
        }
        
        res.status(200).json(modifiedEmpleado);
         
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: "Error al actualizar", detalles: error.message });
    }
};


    
    exports.delete = async (req, res) =>
    {
        try{
            const deleteId = req.params._id;
            const deletedEmpleado = await Empleado.findByIdAndDelete(deleteId);
            res.json(deletedEmpleado)
        }
        catch(error){
            console.log(error)
        }
    }
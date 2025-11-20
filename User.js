const mongoose = require("mongoose")

const direccionSchema = new mongoose.Schema({
    calle: String,
    nro: Number,
})

const userSchema = new mongoose.Schema({
    nombre: String,
    edad: Number,
    direccion: direccionSchema
})

module.exports = mongoose.model("Usuario", userSchema)
const mongoose = require("mongoose")
const express = require("express")
const cors = require("cors")

const User = require("./User")

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hola Mundo")
})

// Editar usuario
app.put("/usuarios/:id", async (req, res) => {
    try {
        const params = req.params
        console.log(params)
        const body = req.body
        if (!body.nombre || !body.edad || !body.direccion) {
            res.status(400).send("Error al editar usuario")
        }
        const actualizado = editarUsuario(params.id, body)
        console.log(actualizado);

        res.json(actualizado)
    } catch (e) {
        console.log(e)
        res.status(400).send("Usuario no encotrado")
    }
})

// Eliminar usuario
app.delete("/usuarios/:id", async (req, res) => {
    try {
        const params = req.params
        console.log(params)
        await User.findByIdAndDelete(params.id)
        res.send("Usuario eliminado con éxito")
    } catch (e) {
        console.log(e)
        res.status(400).send("Usuario no encotrado")
    }
})

// Crear usuario
app.post("/crear", (req, res) => {
    try {
        const body = req.body
        console.log(body)
        const nombreUsuario = body.nombre
        const edadUsuario = body.edad
        const direccionUsuario = body.direccion
        if (!nombreUsuario) {
            res.status(400).send("Falta el nombre")
            return
        }
        if (!edadUsuario) {
            res.status(400).send("Faltan la edad")
            return
        }
        if (!direccionUsuario) {
            res.status(400).send("Faltan la direccion")
            return
        }
        crearUsuario({
            nombre: nombreUsuario,
            edad: edadUsuario,
            direccion: direccionUsuario
        })
        res.send("Usuario creado con éxito")
    } catch (e) {
        console.log(e);
    }
})

// Obtener todos los usuarios
app.get("/usuarios", async (req, res) => {
    try {
        const usuarios = await User.find().limit(50).sort({ nombre: 1 })
        const respuesta = {
            usuarios: usuarios,
            count: usuarios.length,
            message: "Usuarios obtenidos con exito"
        }
        res.json(respuesta)
    } catch (e) {
        console.log(e)
        res.status(500).json({ message: error.message })
    }
})

// Obtener todos los usuarios con un nombre
app.get("/usuarios/buscar/:nombre", async (req, res) => {
    try {
        const params = req.params
        const nombreBusqueda = params.nombre
        const usuarios = await User.find({ nombre: nombreBusqueda })
        res.json(usuarios)
    } catch (e) {
        console.log(e)
        res.status(500).json({ message: error.message })
    }
})

// Obtener el primer usuario con un nombre
app.get("/usuarios/buscarUno/:nombre", async (req, res) => {
    try {
        const params = req.params
        const nombreBusqueda = params.nombre
        const usuarios = await User.findOne({ nombre: nombreBusqueda })
        res.json(usuarios)
    } catch (e) {
        console.log(e)
        res.status(500).json({ message: error.message })
    }
})

async function iniciar() {
    try {
        await mongoose.connect("mongodb+srv://pablo:pablocapo123@pablo.vp5cbw7.mongodb.net/")
        console.log("Conectados con la DB :)")

        app.listen(PORT, () => {
            console.log("Escuchando el puerto " + PORT)
        })


    } catch (e) {
        console.log("Error conectando a la db ", e.message);
    }
}

async function crearUsuario(datosUsuario) {
    try {
        const usuario = await User.create(datosUsuario)
        console.log(usuario);
    } catch (error) {
        console.log(error.message)
    }
}

async function editarUsuario(id, nuevoUsuario) {
    try {
        const actualizado = await User.findByIdAndUpdate(id, nuevoUsuario)
        console.log(actualizado)
        return actualizado
    } catch (e) {
        console.log(e.message)
    }
}

iniciar()

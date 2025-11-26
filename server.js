// este archivo configura y arranca el servidor Express con rutas CRUD para usuarios
const express = require("express");
const sequelize = require("./config/database"); 
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 3000; //  puerto de la API

app.use(express.json());

// rutas CRUD

// Obtener todos los usuarios
app.get("/users", async (req, res) => { 
    try {
        const users = await User.findAll(); 
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message }); 
    }
});

// Obtener un usuario por ID
app.get("/users/:id", async (req, res) => {
    try { 
        const user = await User.findByPk(req.params.id); 
        if (!user) return res.status(404).json({ message: "Usuario no encontrado" }); 
        res.json(user); 
    } catch (err) { 
        res.status(500).json({ error: err.message });
    }
});

// Crear un nuevo usuario
app.post("/users", async (req, res) => {
    try { 
        const { name, email } = req.body;
        if (!name || !email)
            return res.status(400).json({ error: "Nombre y email son requeridos" });
        const newUser = await User.create({ name, email }); 
        res.status(201).json(newUser);
    } catch (err) { 
        res.status(400).json({ error: err.message }); 
    }
});

// Eliminar un usuario por ID
app.delete("/users/:id", async (req, res) => {
    try { 
        const user = await User.findByPk(req.params.id);
        if (!user) 
            return res.status(404).json({ error: "Usuario no encontrado" });
        await user.destroy(); 
        res.status(204).send(); 
    } catch (err) { 
        res.status(500).json({ error: err.message });
    }
});

// Actualizar un usuario por ID (PUT)
app.put("/users/:id", async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

        const { name, email } = req.body;
        if (name !== undefined) user.name = name;
        if (email !== undefined) user.email = email;

        await user.save();
        res.json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// conexion de base y arranque de servidor

// función que intenta conectar a la base con reintentos automáticos
const startServer = async () => { 
    let retries = 5; 
    while (retries) { 
        try { 
            await sequelize.authenticate();
            await sequelize.sync({ force: false }); 
            console.log("✅ Conectado a PostgreSQL y tablas sincronizadas");

            // levantamos el servidor Express
            app.listen(PORT, () =>
                console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
            );
            break; 
        } catch (err) { 
            console.error("❌ Error de conexión, reintentando en 5 segundos...", err.message);
            retries -= 1;
            await new Promise(res => setTimeout(res, 5000));
        }
    }

    if (!retries) { // si no se pudo conectar, mostramos un mensaje de error y finalizamos el proceso
        console.error("🚫 No se pudo conectar a la base de datos después de varios intentos.");
        process.exit(1);
    }
};

// función principal
startServer();
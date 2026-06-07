const express = require('express');
const app = express();

// Permite recibir datos JSON
app.use(express.json());

const port = 3000;

// Variable para guardar usuario registrado
let usuarioGuardado = null;


// Ruta para abrir desde navegador
app.get('/register', (req, res) => {

    res.send("Página de registro funcionando :)");

});


// Registrar usuario
app.post('/register', (req, res) => {

    usuarioGuardado = req.body;

    res.send(
        `Usuario ${usuarioGuardado.usuario} registrado correctamente :)`
    );

});


// Inicio de sesión
app.post('/login', (req, res) => {

    const { usuario, password } = req.body;

    if (
        usuarioGuardado &&
        usuario === usuarioGuardado.usuario &&
        password === usuarioGuardado.password
    ) {

        res.send("Autenticación satisfactoria");

    } else {

        res.send("Error en autenticación");

    }

});


// Encender servidor
app.listen(port, () => {-
    

    console.log(" FUNCIONA");

});
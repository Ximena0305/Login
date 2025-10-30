const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const pool = require('./db/connection');

const app = express();
const PORT = 3000;

//rutas
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());
app.use(express.static('public'));

//sesión
app.use(session({
    secret: 'clave-secreta',
    resave: false,
    saveUninitialized: true
}));
//registro
app.post('/register', async(req, res) => {
    const {username, contrasegna} = req.body;

    try {
        const hash = await bcrypt.hash(contrasegna, 5);
        const linea = await pool.getConnection();
        await linea.query("INSERT INTO usuarios (username, contrasegna) values (?,?)", [username, hash]);
        linea.release();
        res.json({success: true, message: 'Usuario registrado de manera exitosa'});
    } catch(err) {
        res.json({success: false, message: 'Error al registar'});
    }
})

//login
app.post('/login', async(req, res) => {
    const {username, contrasegna} = req.body;

    try {
        const linea = await pool.getConnection();
        const columnas = await linea.query("SELECT * FROM usuarios WHERE USERNAME = ?", [username])
        linea.release();

        if (columnas.length > 0 && await bcrypt.compare(contrasegna, columnas[0].contrasegna)) {
            req.session.user = username;
            return res.json({success: true, message: 'Login correcto'})
        }
        return res.json({success: false, message: 'Usuario o contraseña incorrecta'})
    } catch(err) {
        res.json({success: false, message: 'Error al iniciar sesión'});
    }
});

//comprobar sesion
app.get('/session', (req, res) => {
    if (req.session.user) {
        res.json({logged: true, user: req.session.user});
    } else {
        res.json({logged: false});
    }
});

//cierre
app.get('/logout', (req, res) => { 
    req.session.destroy();
    res.json({success: true, message: 'Sesión cerrada'});
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));

    
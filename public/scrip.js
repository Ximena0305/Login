document.addEventListener('DOMContentLoaded', ()=> {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm){
        loginForm.addEventListener('submit', async e => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const contrasegna = document.getElementById('contrasegna').value;

            const res = await fetch('/login', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify({username, contrasegna})
            });
            const data = await res.json();
            document.getElementById('message').textContent = data.message;
        });
    }
    if (registerForm){
        registerForm.addEventListener('submit', async e => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const contrasegna = document.getElementById('contrasegna').value;

            const res = await fetch('/register', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify({username, contrasegna})
            });
            const data = await res.json();
            document.getElementById('message').textContent = data.message;
        });
    }
});

// Registro
app.post('/register', async (req, res) => {
  const { username, contrasegna } = req.body;
  console.log("📥 Datos recibidos en /register:", username, contrasegna);
});

// Login
app.post('/login', async (req, res) => {
  const { username, contrasegna } = req.body;
  console.log("📥 Datos recibidos en /login:", username, contrasegna);
});
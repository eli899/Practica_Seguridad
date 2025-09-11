console.log("Script cargado correctamente");

// Elementos del DOM
const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const toggleBtn = document.getElementById('toggleBtn');

// Verificar que los elementos existen
if (!loginForm || !errorMessage || !formTitle || !submitBtn || !toggleBtn) {
    console.error("Error: No se pudieron encontrar todos los elementos del DOM");
}

// Base de datos simulada - Usar localStorage para persistencia
let users = JSON.parse(localStorage.getItem('usuarios')) || [];

// Estado inicial: REGISTRO
let isLogin = false;

// Función para alternar entre login y registro
function toggleMode() {
    isLogin = !isLogin;
    
    if (isLogin) {
        formTitle.textContent = "Iniciar Sesión";
        submitBtn.textContent = "Ingresar";
        toggleBtn.textContent = "¿No tienes cuenta? Regístrate";
        toggleBtn.className = "toggle-btn register";
    } else {
        formTitle.textContent = "Registrarse";
        submitBtn.textContent = "Crear Cuenta";
        toggleBtn.textContent = "¿Ya tienes cuenta? Inicia Sesión";
        toggleBtn.className = "toggle-btn login";
    }
    
    // Limpiar mensajes y campos
    errorMessage.textContent = "";
    errorMessage.className = "";
    document.getElementById('username').value = "";
    document.getElementById('password').value = "";
}

// Función para validar entrada
// Validación de login
function validateLoginInput(username, password) {
    if (username.length < 3) {
        return "El usuario debe tener al menos 3 caracteres";
    }
    if (password.length < 1) {
        return "Debe ingresar una contraseña";
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        return "El usuario solo puede contener letras, números y guiones bajos";
    }
    return null;
}

// Validación de registro (contraseña fuerte)
function validateRegisterInput(username, password) {
    if (username.length < 5) {
        return "El usuario debe tener al menos 5 caracteres";
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        return "El usuario solo puede contener letras, números y guiones bajos";
    }

    // Contraseña fuerte: mínimo 8 caracteres, mayúscula, minúscula, número y símbolo
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!passwordRegex.test(password)) {
        return "La contraseña debe tener al menos 8 caracteres, incluyendo mayúsculas, minúsculas, números y símbolos";
    }

    return null;
}


// Event listener para el botón de alternar
if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleMode);
}

// Event listener para el formulario
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log("Formulario enviado");
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        console.log("Usuario:", username, "Modo:", isLogin ? "Login" : "Registro");

        // Validar entrada
        let validationError;
        if (isLogin) {
            validationError = validateLoginInput(username, password);
        } else {
            validationError = validateRegisterInput(username, password);
        }

        if (validationError) {
            showError(validationError);
            return;
        }

         // 🔥 Aquí decides qué hacer según el modo
        if (isLogin) {
            handleLogin(username, password);
        } else {
            handleRegister(username, password);
        }



    });
}

// Función para manejar registro
function handleRegister(username, password) {
    const userExists = users.some(u => u.username === username);
    
    if (userExists) {
        showError('El usuario ya existe');
    } else {
        // Crear nuevo usuario
        const newUser = {
            username: username,
            password: password,
            registeredAt: new Date().toISOString()
        };
        
        users.push(newUser);
        
        // Guardar en localStorage
        localStorage.setItem('usuarios', JSON.stringify(users));
        
        showSuccess('¡Registro exitoso! Cambiando a modo login...');
        
        console.log("Usuario registrado:", username);
        
        // Cambiar automáticamente a LOGIN después de 2 segundos
        setTimeout(() => {
            toggleMode();
        }, 2000);
    }
}

// Función para manejar login
function handleLogin(username, password) {
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        showSuccess('¡Login exitoso! Redirigiendo...');
        
        // Guardar información de sesión
        localStorage.setItem("usuario", username);
        localStorage.setItem("loginTime", new Date().toLocaleString());
        
        console.log("Login exitoso para:", username);
        
        // Redirigir al index después de un breve delay
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
        
    } else {
        showError('Usuario o contraseña incorrectos');
    }
}

// Función para mostrar errores
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.className = "error";
    errorMessage.style.color = "#e53935";
}

// Función para mostrar mensajes de éxito
function showSuccess(message) {
    errorMessage.textContent = message;
    errorMessage.className = "success";
    errorMessage.style.color = "#28a745";
}

// Limpiar mensajes cuando el usuario empiece a escribir
document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (errorMessage.textContent) {
                errorMessage.textContent = "";
                errorMessage.className = "";
            }
        });
    });
});

console.log("Script inicializado correctamente");
console.log("Usuarios registrados:", users.length);

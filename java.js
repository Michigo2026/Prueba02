const API_URL = "https://unefa2026.onrender.com/api/revista";

async function probarConexion() {
    console.log("Iniciando conexión...");
    
    try {
        const response = await fetch(`${API_URL}?nombre=usuario_demo&cedula=V12345678`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        console.log("Respuesta recibida:", data);
        alert("¡Conexión exitosa! Revisa la consola (F12) para ver los datos.");

    } catch (error) {
        console.error("Error capturado:", error);
        // Esto nos mostrará el error real en la pantalla
        alert("Error técnico: " + error.message + ". Revisa la consola.");
    }
}

probarConexion();

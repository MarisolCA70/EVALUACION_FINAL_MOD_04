class AdministradorUsuarios {
    constructor(url = "https://jsonplaceholder.typicode.com/users") {
        this.url = url;
        this.usuarios = []; 
        this.dataCargada = false;
        this.cargarDataXHR();
    }
    cargarDataXHR() {
        console.log("%c[XHR] Iniciando petición mediante XMLHttpRequest...", "color: orange; font-weight: bold;");
        
        const xhr = new XMLHttpRequest();
        xhr.open("GET", this.url, true); // true indica que es asíncrona
        xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                this.usuarios = JSON.parse(xhr.responseText);
                this.dataCargada = true;
                console.log("%c[XHR] ¡Datos almacenados dentro de la clase exitosamente! 📥", "color: green; font-weight: bold;");
            } else {
                console.error("Error al obtener la data del servidor. Estatus: " + xhr.status);
            }
        };

        xhr.onerror = () => {
            console.error("Error de red crítico al intentar conectar con el Web Service.");
        };

        xhr.send(); // Se envía la petición al Web Service
    }
    verificarDisponibilidad() {
        if (!this.dataCargada) {
            alert("Los datos aún se están descargando del servidor. Por favor, espere un segundo.");
            return false;
        }
        return true;
    }
    listarNombres() {
        if (!this.verificarDisponibilidad()) return;
        console.log("---  LISTADO DE TODOS LOS NOMBRES ---");
        this.usuarios.forEach(u => console.log(`• ${u.name}`));
    }
    mostrarInfoBasica(nombreBuscado) {
        if (!this.verificarDisponibilidad()) return;
        const usuario = this.usuarios.find(u => u.name.toLowerCase() === nombreBuscado.toLowerCase());

        if (!usuario) {
            console.warn(`No se encontró ningún usuario con el nombre: "${nombreBuscado}"`);
            return;
        }

        console.log(`---  INFORMACIÓN BÁSICA DE: ${usuario.name} ---`);
        console.log(`Username: ${usuario.username}`);
        console.log(`Correo: ${usuario.email}`);
    }
    mostrarDireccionCompleta(nombreBuscado) {
        if (!this.verificarDisponibilidad()) return;

        const usuario = this.usuarios.find(u => u.name.toLowerCase() === nombreBuscado.toLowerCase());

        if (!usuario) {
            console.warn(`No se encontró ningún usuario con el nombre: "${nombreBuscado}"`);
            return;
        }

        console.log(`---  DIRECCIÓN COMPLETA DE: ${usuario.name} ---`);
        console.log(`Calle: ${usuario.address.street}`);
        console.log(`Departamento/Suite: ${usuario.address.suite}`);
        console.log(`Ciudad: ${usuario.address.city}`);
        console.log(`Código Postal: ${usuario.address.zipcode}`);
        console.log(`Geolocalización -> Lat: ${usuario.address.geo.lat}, Lng: ${usuario.address.geo.lng}`);
    }
    mostrarInfoAvanzada(nombreBuscado) {
        if (!this.verificarDisponibilidad()) return;

        const usuario = this.usuarios.find(u => u.name.toLowerCase() === nombreBuscado.toLowerCase());

        if (!usuario) {
            console.warn(`No se encontró ningún usuario con el nombre: "${nombreBuscado}"`);
            return;
        }

        console.log(`---  INFORMACIÓN AVANZADA DE: ${usuario.name} ---`);
        console.log(`Teléfono: ${usuario.phone}`);
        console.log(`Sitio Web: ${usuario.website}`);
        console.log("Compañía:");
        console.log(`  - Nombre de la Empresa: ${usuario.company.name}`);
        console.log(`  - Frase Clave (Catchphrase): ${usuario.company.catchPhrase}`);
        console.log(`  - Estrategia de Negocio (BS): ${usuario.company.bs}`);
    }
    listarCompaniasYFrases() {
        if (!this.verificarDisponibilidad()) return;

        console.log("---  LISTADO DE COMPAÑÍAS Y SUS CATCHPHRASES ---");
        this.usuarios.forEach(u => {
            console.log(`Empresa: ${u.company.name} | Frase Clave: "${u.company.catchPhrase}"`);
        });
    }
    listarNombresOrdenados() {
        if (!this.verificarDisponibilidad()) return;

        console.log("---  NOMBRES DE USUARIOS ORDENADOS ALFABÉTICAMENTE ---");
        const nombresOrdenados = this.usuarios.map(u => u.name).sort();
        
        nombresOrdenados.forEach((nombre, index) => {
            console.log(`${index + 1}. ${nombre}`);
        });
    }
}

const adminJS = new AdministradorUsuarios();

function ejecutarListarNombres() {
    adminJS.listarNombres();
}

function ejecutarInformacionBasica() {
    const nombreInput = prompt("Ingrese el nombre completo del usuario a buscar (Ej: Leanne Graham):");
    if (nombreInput) adminJS.mostrarInfoBasica(nombreInput);
}

function ejecutarDireccionCompleta() {
    const nombreInput = prompt("Ingrese el nombre del usuario para ver su dirección:");
    if (nombreInput) adminJS.mostrarDireccionCompleta(nombreInput);
}

function ejecutarInformacionAvanzada() {
    const nombreInput = prompt("Ingrese el nombre del usuario para ver su información laboral/avanzada:");
    if (nombreInput) adminJS.mostrarInfoAvanzada(nombreInput);
}

function ejecutarListarCompanias() {
    adminJS.listarCompaniasYFrases();
}

function ejecutarListarNombresOrdenados() {
    adminJS.listarNombresOrdenados();
}
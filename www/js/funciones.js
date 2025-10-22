// Vaciar Campos
function vaciarCamposRegistro() {
    document.querySelector("#txtRegistroUsuario").value = "";
    document.querySelector("#txtRegistroPassword").value = "";
    document.querySelector("#txtRegistroVerificacionPassword").value = "";
    document.querySelector("#sclRegistroPaisResidencia").value = "";
    document.querySelector("#nbrRegistroCaloriasDiarias").value = "";
}
function vaciarCamposLogin() {
    document.querySelector("#txtUsuarioLogin").value = "";
    document.querySelector("#txtLoginPassword").value = "";
}
function vaciarCampoFiltroFecha() {
    document.querySelector("#txtListadoRegistroCFechaDesde").value = "";
    document.querySelector("#txtListadoRegistroCFechaHasta").value = "";
}
function vaciarCamposRegistroComida() {
    document.querySelector("#slcRegistroAlimento").value = "";
    document.querySelector("#nbrRegistroCantidad").value = "";
    document.querySelector("#txtRegistroCFecha").value = "";
}
function suscribirmeAEventos() {
    // Login
    document.querySelector("#btnIniciarSesion").addEventListener("click", btnLoginIngresarHandler);
    document.querySelector("#btnIniciarLogin").addEventListener("click", loginUsuarioIngresar);
    // Registro
    document.querySelector("#btnRegistrarUsuario").addEventListener("click", btnRegistroRegistrarseHandler);
    document.querySelector("#btnRegistrarUsuarioNuevo").addEventListener("click", registrarUsuarioNuevo);
    // Volver a la pantalla inicial sin usuairo registrado
    document.querySelector("#btnVolverMenuInicial").addEventListener("click", btnVolverAlMenuInicialHandler);
    document.querySelector("#btnLoginVolverMenuInicial").addEventListener("click", btnVolverAlMenuInicialHandler);
    //Menu
    document.querySelector("#btnMenuLogin").addEventListener("click", btnMenuLogin);
    document.querySelector("#btnMenuRegistrarse").addEventListener("click", btnMenuRegistrarUsuario);
    //Registrar un nuevo alimento
    document.querySelector("#btnAgregarComida").addEventListener("click", agregarRegistroDeComida);
    //Filtro de registros
    document.querySelector("#btnListadoRegistroFiltrarFecha").addEventListener("click", preGenerarListado);
    document.querySelector("#btnListadoRegistroBorrarFiltro").addEventListener("click", borrarFiltroFechaListado)
    //Mapa
    document.querySelector("#btnBuscarPorPais").addEventListener("click", mostrarUsuariosPorPais);
    document.querySelector("#btnBorrarFiltroMarcas").addEventListener("click", borrarFiltroMapa)
    //Ruteo
    ROUTER.addEventListener("ionRouteDidChange", navegar);//"ionRouteDidChange" notifica a la apli cambios en la navegación
}
/* Menú */
function cerrarMenu() {

    MENU.close();
}
/* Mensajes */
async function mostrarToast(tipo, titulo, mensaje) {
    const toast = document.createElement('ion-toast');
    toast.header = titulo;
    toast.message = mensaje;
    toast.position = 'bottom';
    toast.duration = 2000;
    if (tipo === "ERROR") {
        toast.color = "danger";
    } else if (tipo === "SUCCESS") {
        toast.color = "success";
    } else if (tipo === "WARNING") {
        toast.color = "warning";
    }

    document.body.appendChild(toast);
    return toast.present();
}
//Cargar Paises
function cargarPaises() {
    const url = ApiBaseURL + '/paises.php';
    fetch(url, {
        method: "GET", // Metodo GET, obtengo la informacion que se encuentra en la api.
        headers: {
            "Content-Type": "application/json",
        }
    })
        .then((response) => {
            return response.json();
        })
        .then((data) => {

            if (data.mensaje) {
                mostrarToast('ERROR', 'Error', data.mensaje);
            } else {
                paises = [];
                for (let i = 0; i < data.paises.length; i++) {
                    const paisActual = data.paises[i];
                    paises.push(Paises.parse(paisActual));
                }
                listarPaises(data)
            }
        })
        .catch((error) => {
            mostrarToast('ERROR', 'Error', error);
        });
}
function listarPaises(data) {
    let listaPaises = data.paises;
    let comboDesplegable = "";

    for (let pais of listaPaises) {
        comboDesplegable += `<ion-select-option value=${pais.id}>${pais.name}</ion-select-option>`
    }
    document.querySelector("#sclRegistroPaisResidencia").innerHTML = comboDesplegable;

}
//Cargar lista de Alimentos
function cargarAlimentos() {
    usuarioLogueado = JSON.parse(localStorage.getItem("AppGestionUsuarioLogueado"));
    if (usuarioLogueado) {
        const url = ApiBaseURL + '/alimentos.php';
        fetch(url, {
            method: "GET", // Metodo GET, obtengo la informacion que se encuentra en la api.
            headers: {
                "Content-Type": "application/json",
                'apikey': usuarioLogueado.apiKey,
                'iduser': usuarioLogueado.id
            }
        })
            .then((response) => {
                return response.json();
            })
            .then((data) => {
                if (data.mensaje) {
                    mostrarToast('ERROR', 'Error', data.mensaje);
                } else {
                    alimentos = [];
                    for (let i = 0; i < data.alimentos.length; i++) {
                        const alimentoActual = data.alimentos[i];
                        alimentos.push(Alimentos.parse(alimentoActual));
                    }
                    listadoAlimentos(data);
                }
            })
            .catch((error) => {
                mostrarToast('ERROR', 'Error', error);
            });
    }
}
//Arma el listado de los alimentos con los datos recibidos de listarPaises
function listadoAlimentos(data) {
    let listaAlimentos = data.alimentos;
    let comboDesplegable = "";
    for (let alimento of listaAlimentos) {
        let unidadAlimento = alimento.porcion.slice(-1);
        comboDesplegable += `<ion-select-option value=${alimento.id}>${alimento.nombre} (${unidadAlimento})</ion-select-option>`
    }
    document.querySelector("#slcRegistroAlimento").innerHTML = comboDesplegable;
}
//Guardo los registros en el Array RegistrosAgregados
function cargarListadoRegistros() {
    if (usuarioLogueado) {
        usuarioLogueado = JSON.parse(localStorage.getItem("AppGestionUsuarioLogueado"));
        const url = ApiBaseURL + '/registros.php?idUsuario=' + usuarioLogueado.id;
        fetch(url, {
            method: "GET", // Metodo GET, obtengo la informacion que se encuentra en la api.
            headers: {
                "Content-Type": "application/json",
                'apikey': usuarioLogueado.apiKey,
                'iduser': usuarioLogueado.id
            }
        })
            .then((response) => {
                return response.json();
            })
            .then((data) => {
                if (data.mensaje) {
                    mostrarToast('ERROR', 'Error', data.mensaje);
                } else {
                    registrosAgregados = [];
                    for (let i = 0; i < data.registros.length; i++) {
                        const registroActual = data.registros[i];
                        registrosAgregados.push(RegistrosAgregados.parse(registroActual));
                    }
                }
            })
            .catch(() => {
                mostrarToast('ERROR', 'Error', 'Por favor, intente nuevamente.');
            });
    }
}
function borrarFiltroFechaListado() {
    vaciarCampoFiltroFecha();
    preGenerarListado();
}
// Borrar Registros
function borrarRegistro(registroAEliminar) {
    const url = ApiBaseURL + "/registros.php?idRegistro=" + registroAEliminar;
    usuarioLogueado = JSON.parse(localStorage.getItem("AppGestionUsuarioLogueado"));
    fetch(url, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'apikey': usuarioLogueado.apiKey,
            'iduser': usuarioLogueado.id
        },
    })
        .then((response) => {
            if (!response.ok) {
                // Si la respuesta no es exitosa, mostrar un mensaje de error
                mostrarToast("ERROR", "Error", "No se pudo eliminar el registro");
                throw new Error("No se pudo eliminar el registro");
            }
            // La respuesta no siempre contendrá datos JSON, no es necesario hacer response.json()
            return response.text();  // O puedes usar response.json() si esperas datos JSON en la respuesta
        })
        .then(() => {
            // Si todo va bien, mostrar un mensaje de éxito y realizar alguna acción adicional
            mostrarToast("SUCCESS", "Eliminado", "Se eliminó correctamente", 2000);
            cargarListadoRegistros();
            preGenerarListado();
        })
        .catch((error) => {
            // Capturar errores y mostrar un mensaje de error
            mostrarToast("ERROR", "Error", error.message);
        });
}
//funcion para obtener datos de un alimento por intermedio de su id y el atributo a buscar
function obtenerDatosDeUnAlimento(id, atributoBuscado) {
    let idAlimentoBuscar = id;
    let atributoABuscar = atributoBuscado;
    let resultadoBusqueda = null;
    if (idAlimentoBuscar && atributoABuscar) {
        for (let i = 0; i < alimentos.length; i++) {
            const unAlimento = alimentos[i];
            if (idAlimentoBuscar === unAlimento.id) {
                resultadoBusqueda = unAlimento[atributoABuscar];
            }
        }
    }
    return resultadoBusqueda;
}
//Funcion para marcar los paises de acuerdo a los requisitos del valor que ingresa el usuario y que sea numerico y mayor a 0
function marcarLosPaises(dataPaises) {
    borrarMarcasMapa();
    marcadoresUsuario = [];
    let latitudePais, longitudePais;
    let filtroPaisesPorUsuarios = document.querySelector("#txtBuscarCantidadUsuarioS").value;//Cantidad de usuarios Minimo por paises
    let paisCorrecto = false;
    if (filtroPaisesPorUsuarios >= 0 && !isNaN(filtroPaisesPorUsuarios)) {
        for (unPais of dataPaises.paises) {
            if (paisEsCorrecto(unPais.id)) {// Verifico si el pais es correcto                 
                if (unPais.cantidadDeUsuarios >= filtroPaisesPorUsuarios) {
                    latitudePais = obtenerLatitudePaises(unPais.id);
                    longitudePais = obtenerLongitudePaises(unPais.id);
                    marcadorUsuarios = L.marker([latitudePais, longitudePais], { icon: posicionUsuarioIcono }).addTo(map);
                    marcadoresUsuario.push(marcadorUsuarios) //me guardo los marcadores paises en el array marcadoresUsuario
                    paisCorrecto = true;//Pais correcto
                }
            }
        }
    }
    else {
        mostrarToast("ERROR", "Error", "Ingrese un valor Numerico mayor a 0", 2000);
    }

}
//Funcion para marcar
function inicializarMapa() {
    if (!map) {
        map = L.map('mapa-Paises').setView([posicionUsuario.latitude, posicionUsuario.longitude], 17);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
        marcadorUsuarios = L.marker([posicionUsuario.latitude, posicionUsuario.longitude], { icon: posicionUsuarioIcono }).addTo(map).bindPopup(`Mi posición actual`).openPopup();

    }
}
function borrarMarcasMapa() {
    map.eachLayer(function (layer) {// recorre todos los elemtnos en el mapa y los elimina si es que hay
        if (layer instanceof L.Marker) { // evalua la capa y si tiene marcadores
            map.removeLayer(layer);
        }
    });
    marcadorUsuarios = L.marker([posicionUsuario.latitude, posicionUsuario.longitude], { icon: posicionUsuarioIcono }).addTo(map).bindPopup(`Mi posición actual`).openPopup();
}
//Verificacion del pais (ya que habian paises cargados que no correspondian)
function paisEsCorrecto(paisCorrecto) {
    for (pais of paises) {
        if (pais.id == paisCorrecto) {
            return true;
        }
    }
    return false;
}
function obtenerLatitudePaises(unPais) {
    for (pais of paises) {
        if (pais.id == unPais) {
            return pais.latitude
        }
    }
    return false;
}
function obtenerLongitudePaises(unPais) {
    for (pais of paises) {
        if (pais.id == unPais) {
            return pais.longitude
        }
    }
    return false;
}
//Carga la posicion del usuario si permite, si no acepta queda la ubicacion predeterminada
/* function cargarPosicionUsuario() {
    if (Capacitor.isNativePlatform()) {
        // Carga la posicion desde el cel    
        const loadCurrentPosition = async () => {// en esta constante se guarda una funcion anonima
            const resultado = await Capacitor.Plugins.Geolocation.getCurrentPosition({ timeout: 3000 });//se le pide la localizacion al usuario y espera
            if (resultado.coords && resultado.coords.latitude) {
                posicionUsuario = {
                    latitude: resultado.coords.latitude,
                    longitude: resultado.coords.longitude
                }
            }
        };
        loadCurrentPosition();
    } else {
        // Cargo la posicion desde la web
        window.navigator.geolocation.getCurrentPosition(
            // funcion para que nos pase informacion si esta todo OK 
            function (pos) {
                if (pos && pos.coords && pos.coords.latitude) {
                    posicionUsuario = {
                        latitude: pos.coords.latitude,
                        longitude: pos.coords.longitude
                    };
                }
            },
            // si viene a esta funcion es xq NO esta todo ok pero va a la posicion de ORT(posicionInicial)
            function () {
            });
    }

} */
function borrarFiltroMapa() {
    borrarMarcasMapa();
    /* cargarPosicionUsuario(); */
    marcadorUsuarios = L.marker([posicionUsuario.latitude, posicionUsuario.longitude], { icon: posicionUsuarioIcono }).addTo(map).bindPopup(`Mi posición actual`).openPopup();
}



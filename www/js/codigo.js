let usuarioLogueado = false;
const ApiBaseURL = 'https://calcount.develotion.com';

//array
let paises = [];
let alimentos = [];
let registrosAgregados = [];

//Mapa
let marcadoresUsuario = [];
let map = null;
let marcadorUsuarios = null;
let posicionUsuario = {
    latitude: -34.903816878814354,
    longitude: -56.19059048108193
};
let posicionUsuarioIcono = L.icon({
    iconUrl: 'img/ImagenUsuario.png',
    iconSize: [30, 30],
});

//Pantallas, navegacion y ruteo
const PANTALLA_INICIAL = document.querySelector("#pantalla-menuInicial");
const PANTALLA_LOGIN = document.querySelector("#pantalla-menuLogin");
const PANTALLA_REGISTROUSUARIO = document.querySelector("#pantalla-menuRegistrarUsuario");
const PANTALLA_AGREGARREGISTROCOMIDA = document.querySelector("#pantalla-menuAgregarComida");
const PANTALLA_LISTADODEREGISTROS = document.querySelector("#pantalla-menuListadoDeRegistros");
const PANTALLA_INFORMECALORIAS = document.querySelector("#pantalla-menuInformeCalorias");
const PANTALLA_MAPA = document.querySelector("#pantalla-menuMapa");
const MENU = document.querySelector("#menu");
const ROUTER = document.querySelector("#ruteo");
const NAV = document.querySelector("#nav");
inicializar();
function inicializar() {
    suscribirmeAEventos();
}
function actualizarMenu() {
    if (usuarioLogueado) {
        ocultarPantallas();
        opcionesParaElMenu("block", "none");

    }
    else {
        mostrarPantallaInicial();
        opcionesParaElMenu("none", "block");
    }
}
//Funcion de navegacion
function navegar(evt) {
    actualizarUsuarioLogueadoDesdeLocalStorage();
    actualizarMenu();
    ocultarPantallas();
    const pantallaDestino = evt.detail.to;
    switch (pantallaDestino) {
        case "/":
            if (usuarioLogueado) {
                mostrarPantallaListadoDeRegistros();
                NAV.setRoot("page-listadoRegistros");
                NAV.popToRoot();
            }
            else {
                mostrarPantallaInicial();
                NAV.setRoot("page-inicio");
                NAV.popToRoot();
            }
            break;
        case "/login":
            mostrarPantallaLogin();
            break;
        case "/registro":
            mostrarPantallaRegistrarUsuario();
            break;
        case "/agregar_registro_comida":
            mostrarPantallaAgregarComida();
            break;
        case "/listado_de_registros":
            mostrarPantallaListadoDeRegistros();
            break;
        case "/informe_de_calorias":
            mostrarPantallaInformeCalorias();
            break;
        case "/mapa":
            mostrarPantallaMapa();
            break;
    }
}
//Registra Usuarios Nuevos
function registrarUsuarioNuevo() {
    const usuarioAregistrar = document.querySelector("#txtRegistroUsuario").value;
    const passwordAregistrar = document.querySelector("#txtRegistroPassword").value;
    const verificacionPasswordAregistrar = document.querySelector("#txtRegistroVerificacionPassword").value;
    const paisResidenciaAregistrar = document.querySelector("#sclRegistroPaisResidencia").value;
    const caloriasDiariasAregistrar = Number(document.querySelector("#nbrRegistroCaloriasDiarias").value);
    if (usuarioAregistrar && passwordAregistrar && verificacionPasswordAregistrar && paisResidenciaAregistrar && caloriasDiariasAregistrar) {
        if (passwordAregistrar === verificacionPasswordAregistrar) {
            const url = ApiBaseURL + '/usuarios.php';
            const data = {
                "usuario": usuarioAregistrar,
                "password": passwordAregistrar,
                "idPais": paisResidenciaAregistrar,
                "caloriasDiarias": caloriasDiariasAregistrar,
            };
            fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            })
                .then((response) => {
                    return response.json();
                })
                .then((data) => {
                    if (data.mensaje) {
                        mostrarToast('ERROR', 'Error', data.mensaje);
                    } else {
                        vaciarCamposRegistro();
                        usuarioLogueado = localStorage.setItem("AppGestionUsuarioLogueado", JSON.stringify(Usuario.parse(data)));//Guardoa el usuario del LocalStorage
                        mostrarToast('SUCCESS', 'Ingreso exitoso', 'Se ha iniciado sesión.');                        
                        /*    cargarPosicionUsuario(); */
                        NAV.setRoot("page-listadoRegistros");
                        NAV.popToRoot();
                    }
                })
                .catch(() => {
                    mostrarToast('ERROR', 'Error', 'Por favor, intente nuevamente.');
                });
        } else {
            mostrarToast('ERROR', 'Error', 'El password y la verificación no coinciden.');
        }
    } else {
        mostrarToast('ERROR', 'Error', 'Todos los campos son obligatorios.');
    }
}
//Me guarda el usuario en una constante para poder permanecer logueado
function actualizarUsuarioLogueadoDesdeLocalStorage() {
    const usuarioGuardadoEnLocalStorage = localStorage.getItem("AppGestionUsuarioLogueado");//Me devuelve los datos del localStorage y lo guardo en la const
    if (usuarioGuardadoEnLocalStorage) {
        usuarioLogueado = JSON.parse(usuarioGuardadoEnLocalStorage);
    } else {
        usuarioLogueado = null;
    }
}
//Login
function loginUsuarioIngresar() {
    const usuarioIngresado = document.querySelector("#txtUsuarioLogin").value;
    const passwordIngresado = document.querySelector("#txtLoginPassword").value;
    if (usuarioIngresado && passwordIngresado) {
        const url = ApiBaseURL + '/login.php';
        const data = {
            "usuario": usuarioIngresado,
            "password": passwordIngresado
        };
        fetch(url, {
            method: "POST",//El metodo Post da de alta info a la api
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
            .then((response) => {
                return response.json();
            })
            .then((data) => {
                if (data.mensaje) {
                    mostrarToast('ERROR', 'Error', data.mensaje);
                } else {
                    vaciarCamposLogin();
                    usuarioLogueado = localStorage.setItem("AppGestionUsuarioLogueado", JSON.stringify(Usuario.parse(data)));//Guardoa el usuario del LocalStorage
                    mostrarToast('SUCCESS', 'Ingreso exitoso', 'Se ha iniciado sesión.');                    
                    /*  cargarPosicionUsuario(); */
                    NAV.setRoot("page-listadoRegistros");
                    NAV.popToRoot();
                }
            })
            .catch(() => {
                mostrarToast('ERROR', 'Error', 'Por favor, intente nuevamente.');
            });
    } else {
        mostrarToast('ERROR', 'Error', 'Todos los campos son obligatorios.');
    }
}
//Cerrar Sesion
function cerrarSesion() {
    vaciarCampoFiltroFecha();
    vaciarCamposRegistroComida();
    filtroPaisesPorUsuarios = document.querySelector("#txtBuscarCantidadUsuarioS").value = ""; 
    cerrarMenu();
    localStorage.clear();
    usuarioLogueado = null;
    NAV.setRoot("page-inicio");
    NAV.popToRoot();
}
//Agregar registros de comidas
function agregarRegistroDeComida() {
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];//Fecha del dia actual
    const fechaCampo = document.querySelector("#txtRegistroCFecha");
    fechaCampo.setAttribute('max', formattedDate);
    let alimento = document.querySelector("#slcRegistroAlimento").value;
    let cantidadAlimento = document.querySelector("#nbrRegistroCantidad").value;
    let fechaAlimento = document.querySelector("#txtRegistroCFecha").value;
    let idUsu = usuarioLogueado.id;
    let apiKeyUsu = usuarioLogueado.apiKey;
    if (alimento && cantidadAlimento && fechaAlimento) {
        if (cantidadAlimento !== "e" && cantidadAlimento > 0) {
            if (fechaAlimento > formattedDate) {
                mostrarToast('ERROR', 'Error', 'La fecha no puede ser posterior a hoy.');
                return;
            }
            else {
                const url = ApiBaseURL + '/registros.php';
                const data = {
                    "idAlimento": alimento,
                    "idUsuario": idUsu,
                    "cantidad": cantidadAlimento,
                    "fecha": fechaAlimento,
                };
                fetch(url, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        'apikey': apiKeyUsu,
                        'iduser': idUsu
                    },
                    body: JSON.stringify(data)
                })
                    .then((response) => {

                        if (response.status === 200) {
                            vaciarCamposRegistroComida();
                            NAV.setRoot("page-agregarComida");
                            NAV.popToRoot();
                        }
                        return response.json();
                    })
                    .then((data) => {

                        if (data.mensaje) {
                            mostrarToast('SUCCESS', 'Ingreso Exitoso', data.mensaje);
                        }
                    })
            }
        }
        else {
            mostrarToast('ERROR', 'Error', 'La cantidad tiene que ser mayor a 0.');
        }
    }
    else {
        mostrarToast('ERROR', 'Error', 'Todos los campos son obligatorios.');
    }

}
//Obtengo los datos de los registros que estan en la api y con la funcion mostrarListado junto al a repuesta del segundo den listo.
function preGenerarListado() {
    if (usuarioLogueado) {
        usuarioLogueado = JSON.parse(localStorage.getItem("AppGestionUsuarioLogueado"));
        const url = ApiBaseURL + '/registros.php?idUsuario=' + usuarioLogueado.id;
        document.querySelector("#listadoDeRegistros").innerHTML = "";
        fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "apiKey": usuarioLogueado.apiKey,
                'iduser': usuarioLogueado.id
            },
        })
            .then((response) => {
                return response.json();
            })
            .then((respuesta) => {

                mostrarListadoyFiltro(respuesta);// Me devuelve un array con los registros
            })
            .catch(() => {
                mostrarToast('ERROR', 'Error', 'Por favor, intente nuevamente.');
            });
    }
}
//con esta funcion genero el listado y permito filtrar
function mostrarListadoyFiltro(lista) {
    const fechaDesde = document.querySelector("#txtListadoRegistroCFechaDesde").value.trim();
    const fechaHasta = document.querySelector("#txtListadoRegistroCFechaHasta").value.trim();
    let verRegistro = "";
    if (fechaDesde !== "" && fechaHasta !== "") {
        if (fechaDesde > fechaHasta) {
            mostrarToast("ERROR", "Error", "La fecha inicial no puede ser posterio a la final"); //Muestra el error e igual muestro todos los registros que hay
        }
        else { // Si las fechas del filtro estan bien, muestra los registros en las fechas marcadas.
            for (let registro of lista.registros) {
                if (registro.fecha >= fechaDesde && registro.fecha <= fechaHasta) {
                    let idAlimento = registro.idAlimento;
                    let nombre = obtenerDatosDeUnAlimento(idAlimento, "nombre");
                    let calorias = obtenerDatosDeUnAlimento(idAlimento, "calorias");
                    let imagen = obtenerDatosDeUnAlimento(idAlimento, "imagen");
                    let porcion = obtenerDatosDeUnAlimento(idAlimento, "porcion");
                    let porcionNumero = parseInt(porcion);
                    let cantidad = registro.cantidad;
                    verRegistro += `  <ion-item>             
                                           <ion-label>
                                           <ion-thumbnail slot="start">
                                           <img src="https://calcount.develotion.com/imgs/${imagen}.png" width="100"/>
                                           </ion-thumbnail>                                            
                                               <h2>Nombre: ${nombre}</h2>                                          
                                               <p>Calorias: ${((cantidad) * calorias) / porcionNumero}</p>                                  
                                          </ion-label>
                                           <ion-button onclick="borrarRegistro(${registro.id})">Borrar</ion-button>
                             </ion-item>`;
                }
            }
        }

    }
    else if (fechaDesde !== "" || fechaHasta !== "") {
        mostrarToast("ERROR", "Error", "Ambas fechas tienen que estar o ninguna");
    }
    else {//si las fechas estan vacias.
        for (let registro of lista.registros) {
            let idAlimento = registro.idAlimento;
            let nombre = obtenerDatosDeUnAlimento(idAlimento, "nombre");
            let calorias = obtenerDatosDeUnAlimento(idAlimento, "calorias");
            let imagen = obtenerDatosDeUnAlimento(idAlimento, "imagen");
            let porcion = obtenerDatosDeUnAlimento(idAlimento, "porcion");
            let porcionNumero = parseInt(porcion);
            let cantidad = registro.cantidad;
            verRegistro += `  <ion-item>             
                                   <ion-label>
                                   <ion-thumbnail slot="start">
                                   <img src="https://calcount.develotion.com/imgs/${imagen}.png" width="100"/>
                                   </ion-thumbnail>                                            
                                       <h2>Nombre: ${nombre}</h2>                                          
                                       <p>Calorias: ${((cantidad) * calorias) / porcionNumero}</p>                                  
                                  </ion-label>
                                   <ion-button onclick="borrarRegistro(${registro.id})">Borrar</ion-button>
                     </ion-item>`;
        }
    }
    opcionesParaElMenu("block", "none");
    document.querySelector("#listadoDeRegistros").innerHTML = verRegistro;
}
//Obtengo los registros
function preMostrarInformeDeCalorias() {
    usuarioLogueado = JSON.parse(localStorage.getItem("AppGestionUsuarioLogueado"));
    const url = ApiBaseURL + '/registros.php?idUsuario=' + usuarioLogueado.id;
    document.querySelector("#listadoDeRegistros").innerHTML = "";
    fetch(url, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "apiKey": usuarioLogueado.apiKey,
            'iduser': usuarioLogueado.id
        },
    })
        .then((response) => {
            return response.json();
        })
        .then((respuesta) => {
            mostrarCalorias(respuesta);// Me devuelve un array con los registros

        });
}
//Funcion para mostrar y calcular las calorias totales y diarias
function mostrarCalorias(lista) {
    let caloriasTotales = 0;
    let caloriasDiarias = 0;
    let caloriasObjetivo = usuarioLogueado.caloriasDiarias;
    let fechaHoy = new Date().toISOString().split("T")[0];
    let verInformeCalorias = "";
    let color = "";
    for (registro of lista.registros) {
        let idAlimento = registro.idAlimento;
        let fechaRegistro = registro.fecha
        let calorias = obtenerDatosDeUnAlimento(idAlimento, "calorias");
        let porcion = parseInt(obtenerDatosDeUnAlimento(idAlimento, "porcion"));
        let cantidad = registro.cantidad;
        caloriasTotales += cantidad * calorias / porcion;
        if (fechaHoy === fechaRegistro) {
            caloriasDiarias += cantidad * calorias / porcion

            if (caloriasDiarias > caloriasObjetivo) {
                color = "red";
            } else if (caloriasDiarias >= caloriasObjetivo * 0.9) {
                color = "yellow";
            } else {
                color = "green";
            }
        }
    }
    verInformeCalorias = `<ion-item>             
                                   <ion-label>   
                                   <br>                                                                     
                                       <h2>Calorias Totales: ${caloriasTotales}</h2><br>
                                       <h2>Calorias Diarias: <span style="color: ${color};">${caloriasDiarias}</span></h2>                                         
                                                                      
                                  </ion-label>                                  
                         </ion-item>`;
    opcionesParaElMenu("block", "none");
    document.querySelector("#informeCalorias").innerHTML = verInformeCalorias;

}
function mostrarUsuariosPorPais() {
    const url = ApiBaseURL + "/usuariosPorPais.php"
    usuarioLogueado = JSON.parse(localStorage.getItem("AppGestionUsuarioLogueado"));
    fetch(url, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "apiKey": usuarioLogueado.apiKey,
            'iduser': usuarioLogueado.id
        },
    })
        .then((response) => {
            return response.json();

        })
        .then((respuesta) => { // La respuesta son todos los paises que estan en postman con usuarios registrados (hay incorrectos)           
            if (respuesta && respuesta.codigo === 200 && respuesta.paises && respuesta.paises.length > 0) {
                marcarLosPaises(respuesta);
                document.querySelector("#txtBuscarCantidadUsuarioS").value = "";
            }
        })
        .catch(() => {
            mostrarToast('ERROR', 'Error', 'Por favor, intente nuevamente.');
        });
}

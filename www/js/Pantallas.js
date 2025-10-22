function ocultarPantallas() {
    PANTALLA_INICIAL.style.display = "none";
    PANTALLA_LOGIN.style.display = "none";
    PANTALLA_REGISTROUSUARIO.style.display = "none";
    PANTALLA_AGREGARREGISTROCOMIDA.style.display = "none";
    PANTALLA_LISTADODEREGISTROS.style.display = "none";
    PANTALLA_INFORMECALORIAS.style.display = "none";
    PANTALLA_MAPA.style.display = "none";
}
function opcionesParaElMenu(estaLogueado, noEstaLogueado) {
    document.querySelector("#btnMenuLogin").style.display = noEstaLogueado;
    document.querySelector("#btnMenuRegistrarse").style.display = noEstaLogueado;
    document.querySelector("#btnMenuInicio").style.display = noEstaLogueado;
    document.querySelector("#btnMenuCerrarSesion").style.display = estaLogueado;
    document.querySelector("#btnMenuAgregarRegistroComida").style.display = estaLogueado;
    document.querySelector("#btnMenuListadoDeRegistros").style.display = estaLogueado;
    document.querySelector("#btnMenuInformesDeCalorias").style.display = estaLogueado;
    document.querySelector("#btnMenuMapa").style.display = estaLogueado;
}
function mostrarPantallaInicial() {
    PANTALLA_INICIAL.style.display = "block";
}
function mostrarPantallaLogin() {
    PANTALLA_LOGIN.style.display = "block";
}
function mostrarPantallaRegistrarUsuario() {
    paises = []
    cargarPaises();
    PANTALLA_REGISTROUSUARIO.style.display = "block";
}
function mostrarPantallaAgregarComida() {
    cargarAlimentos();
    PANTALLA_AGREGARREGISTROCOMIDA.style.display = "block"
}
function mostrarPantallaListadoDeRegistros() {
    cargarAlimentos();
    registrosAgregados = [];
    cargarListadoRegistros();
    PANTALLA_LISTADODEREGISTROS.style.display = "block";
    preGenerarListado();
}
function mostrarPantallaInformeCalorias() {
    cargarListadoRegistros();
    preMostrarInformeDeCalorias();
    PANTALLA_INFORMECALORIAS.style.display = "block";
}
function mostrarPantallaMapa() {
    cargarPaises();
    PANTALLA_MAPA.style.display = "block";
    inicializarMapa();
}
function btnLoginIngresarHandler() {
    ocultarPantallas();
    mostrarPantallaLogin();
}
function btnRegistroRegistrarseHandler() {
    ocultarPantallas();
    mostrarPantallaRegistrarUsuario();
}
function btnVolverAlMenuInicialHandler() {
    ocultarPantallas();
    mostrarPantallaInicial();
}
function btnMenuLogin() {
    ocultarPantallas();
    mostrarPantallaLogin();
}
function btnMenuRegistrarUsuario() {
    ocultarPantallas();
    mostrarPantallaRegistrarUsuario();
}
function btnMenuAgregarRegistroComida() {
    ocultarPantallas();
    mostrarPantallaAgregarComida();
}
function btnMenuListadoDeRegistros() {
    ocultarPantallas();
    mostrarPantallaListadoDeRegistros();
}
function btnMenuInformeCalorias() {
    ocultarPantallas();
    mostrarPantallaInformeCalorias();
}
function btnMenuMapa() {
    ocultarPantallas();
    mostrarPantallaMapa();
}

$(document).ready(function () {

    // btn1 - Ocultar párrafos
    $("#btn1").click(function () {
        $("#contenedor-parrafos .row").hide();
    });

    // btn2 - Mostrar párrafos
    $("#btn2").click(function () {
        $("#contenedor-parrafos .row").show();
    });

    // btn3 - Ocultar despacio
    $("#btn3").click(function () {
        $("#contenedor-parrafos .row").hide("slow");
    });

    // btn4 - Mostrar despacio 
    $("#btn4").click(function () {
        $("#contenedor-parrafos .row").show("slow");
    });

    // btn5 - Ocultar con slide
    $("#btn5").click(function () {
        $("#contenedor-parrafos .row").slideUp(2000);
    });

    // btn6 - Mostrar con slide
    $("#btn6").click(function () {
        $("#contenedor-parrafos .row").slideDown(2000);
    });

});
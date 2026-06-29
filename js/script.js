$(document).ready(function () {

    $("#loginForm").submit(function (event) {
        event.preventDefault();

        let email = $("#email").val();
        let password = $("#password").val();

        if (email !== "" && password !== "") {
            $("#alert-container").html(
                "<div class='alert alert-success'>Inicio de sesión exitoso</div>"
            );

            setTimeout(function () {
                window.location.href = "menu.html";
            }, 1500);

        } else {
            $("#alert-container").html(
                "<div class='alert alert-danger'>Debe ingresar email y contraseña</div>"
            );
        }
    });

});
$(document).ready(function () {

    $("#btnDepositar").click(function () {
        $("#mensajeMenu").html(
            "<div class='alert alert-info'>Redirigiendo a Depositar</div>"
        );

        setTimeout(function () {
            window.location.href = "deposit.html";
        }, 1000);
    });

    $("#btnEnviar").click(function () {
        $("#mensajeMenu").html(
            "<div class='alert alert-info'>Redirigiendo a Enviar Dinero</div>"
        );

        setTimeout(function () {
            window.location.href = "sendmoney.html";
        }, 1000);
    });

    $("#btnMovimientos").click(function () {
        $("#mensajeMenu").html(
            "<div class='alert alert-info'>Redirigiendo a Últimos Movimientos</div>"
        );

        setTimeout(function () {
            window.location.href = "transactions.html";
        }, 1000);
    });

});

$(document).ready(function () {

    let saldo = Number(localStorage.getItem("saldo")) || 1000000;

    $("#saldo").text("$" + saldo.toLocaleString("es-CL"));

});

$(document).ready(function () {

    let saldo = Number(localStorage.getItem("saldo")) || 1000000;

    $("#saldoActual").text("$" + saldo.toLocaleString("es-CL"));

    $("#depositForm").submit(function (event) {

        event.preventDefault();

        let monto = Number($("#monto").val());

        if (monto <= 0) {

            $("#alert-container").html(
                "<div class='alert alert-danger'>Ingrese un monto válido</div>"
            );

            return;
        }

        saldo = saldo + monto;

        localStorage.setItem("saldo", saldo);

        let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

        movimientos.push("Depósito +$" + monto.toLocaleString("es-CL"));

        localStorage.setItem("movimientos", JSON.stringify(movimientos));

        $("#montoDepositado").text(
            "Monto depositado: $" + monto.toLocaleString("es-CL")
        );

        $("#alert-container").html(
            "<div class='alert alert-success'>Depósito realizado correctamente</div>"
        );

        setTimeout(function () {
            window.location.href = "menu.html";
        }, 2000);

    });

});
$(document).ready(function () {

    function cargarContactos(filtro = "") {
        let contactos = JSON.parse(localStorage.getItem("contactos")) || [];

        $("#listaContactos").html('<option value="">Seleccione un contacto</option>');

        contactos.forEach(function (contacto) {
            let texto = contacto.nombre + " - " + contacto.banco;

            if (
                contacto.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
                contacto.alias.toLowerCase().includes(filtro.toLowerCase()) ||
                filtro === ""
            ) {
                $("#listaContactos").append(
                    `<option value="${contacto.nombre}">${texto}</option>`
                );
            }
        });
    }

    cargarContactos();

    $("#btnMostrarContacto").click(function () {
        let modal = new bootstrap.Modal(document.getElementById("contacto"));
        modal.show();
    });

    $("#btnGuardarContacto").click(function () {

        let nombre = $("#nombreContacto").val();
        let cbu = $("#cbuContacto").val();
        let alias = $("#aliasContacto").val();
        let banco = $("#bancoContacto").val();

        if (nombre === "" || cbu === "" || alias === "" || banco === "") {
            $("#mensajeEnvio").html(
                "<div class='alert alert-danger'>Complete todos los datos del contacto</div>"
            );
            return;
        }

        if (cbu.length < 6) {
            $("#mensajeEnvio").html(
                "<div class='alert alert-danger'>El CBU debe tener al menos 6 números</div>"
            );
            return;
        }

        let contactos = JSON.parse(localStorage.getItem("contactos")) || [];

        contactos.push({
            nombre: nombre,
            cbu: cbu,
            alias: alias,
            banco: banco
        });

        localStorage.setItem("contactos", JSON.stringify(contactos));

        cargarContactos();

        $("#nombreContacto").val("");
        $("#cbuContacto").val("");
        $("#aliasContacto").val("");
        $("#bancoContacto").val("");

        let modal = bootstrap.Modal.getInstance(document.getElementById("contacto"));
        modal.hide();

        $("#mensajeEnvio").html(
            "<div class='alert alert-success'>Contacto agregado correctamente</div>"
        );
    });

    $("#btnBuscarContacto").click(function () {

        let busqueda = $("#buscarContacto").val();

        cargarContactos(busqueda);

        if (busqueda === "") {

            $("#resultadoBusqueda").html(
                "<span class='text-danger'>Ingrese un nombre o alias para buscar</span>"
            );

        } else {

            let cantidad = $("#listaContactos option").length - 1;

            if (cantidad > 0) {

                $("#resultadoBusqueda").html(
                    "<span class='text-success'>Contacto encontrado. Revise la lista de contactos.</span>"
                );

            } else {

                $("#resultadoBusqueda").html(
                    "<span class='text-danger'>Contacto no encontrado</span>"
                );

            }
        }

    });

    $("#listaContactos").change(function () {
        if ($(this).val() !== "") {
            $("#btnEnviarDinero").show();
        } else {
            $("#btnEnviarDinero").hide();
        }
    });

    $("#btnEnviarDinero").click(function () {

        let contacto = $("#listaContactos").val();
        let monto = Number($("#montoEnviar").val());
        let saldo = Number(localStorage.getItem("saldo")) || 1000000;

        if (contacto === "") {
            $("#mensajeEnvio").html(
                "<div class='alert alert-danger'>Seleccione un contacto</div>"
            );
            return;
        }

        if (monto <= 0) {
            $("#mensajeEnvio").html(
                "<div class='alert alert-danger'>Ingrese un monto válido</div>"
            );
            return;
        }

        if (monto > saldo) {
            $("#mensajeEnvio").html(
                "<div class='alert alert-danger'>Saldo insuficiente</div>"
            );
            return;
        }

        saldo = saldo - monto;
        localStorage.setItem("saldo", saldo);

        let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

        movimientos.push(
            "Transferencia -$" + monto.toLocaleString("es-CL") + " a " + contacto
        );

        localStorage.setItem("movimientos", JSON.stringify(movimientos));

        $("#mensajeEnvio").html(
            "<div class='alert alert-success'>Dinero enviado correctamente</div>"
        );

        $("#montoEnviar").val("");
        $("#btnEnviarDinero").hide();
    });

});
$(document).ready(function () {

    function mostrarUltimosMovimientos(filtro = "todos") {

        let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

        $("#listaMovimientos").html("");

        let movimientosFiltrados = movimientos.filter(function (movimiento) {

            if (filtro === "todos") {
                return true;
            }

            if (filtro === "deposito") {
                return movimiento.includes("Depósito");
            }

            if (filtro === "transferencia") {
                return movimiento.includes("Transferencia");
            }
        });

        if (movimientosFiltrados.length === 0) {
            $("#listaMovimientos").html(
                "<li class='list-group-item'>No hay movimientos registrados</li>"
            );
        } else {
            movimientosFiltrados.forEach(function (movimiento) {
                $("#listaMovimientos").append(
                    "<li class='list-group-item'>" + movimiento + "</li>"
                );
            });
        }
    }

    mostrarUltimosMovimientos();

    $("#filtroMovimientos").change(function () {
        let filtro = $(this).val();
        mostrarUltimosMovimientos(filtro);
    });

});
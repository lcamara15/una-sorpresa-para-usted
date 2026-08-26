// ==============================
// COMBINACIÓN DEL CANDADO
// ==============================

let combinacionActual = [0, 0, 0, 0, 0, 0];

const combinacionCorrecta = [2, 6, 0, 6, 2, 4];



// ==============================
// ELEMENTOS PRINCIPALES
// ==============================

const pantallaInicio =
    document.getElementById("inicio");

const pantallaBusqueda =
    document.getElementById("busqueda");

const pantallaRegalo =
    document.getElementById("regalo");

const pantallaCupones =
    document.getElementById("cupones");


const botonDesbloquear =
    document.getElementById("desbloquear");

const mensajeError =
    document.getElementById("mensaje-error");

const regaloEscondido =
    document.getElementById("regalo-escondido");

const pistaInferior =
    document.getElementById("pista-inferior");



// ==============================
// ACTUALIZAR NÚMEROS DEL CANDADO
// ==============================

function actualizarDigito(posicion) {

    const elemento =
        document.getElementById(
            `numero-${posicion}`
        );

    elemento.textContent =
        combinacionActual[posicion];
}



// ==============================
// FLECHAS PARA SUBIR
// ==============================

const botonesSubir =
    document.querySelectorAll(".subir");


botonesSubir.forEach((boton) => {

    boton.addEventListener(
        "click",
        () => {

            const posicion =
                Number(
                    boton.dataset.posicion
                );

            combinacionActual[posicion]++;

            if (
                combinacionActual[posicion] > 9
            ) {

                combinacionActual[posicion] = 0;
            }

            actualizarDigito(posicion);
        }
    );

});



// ==============================
// FLECHAS PARA BAJAR
// ==============================

const botonesBajar =
    document.querySelectorAll(".bajar");


botonesBajar.forEach((boton) => {

    boton.addEventListener(
        "click",
        () => {

            const posicion =
                Number(
                    boton.dataset.posicion
                );

            combinacionActual[posicion]--;

            if (
                combinacionActual[posicion] < 0
            ) {

                combinacionActual[posicion] = 9;
            }

            actualizarDigito(posicion);
        }
    );

});



// ==============================
// COMPROBAR COMBINACIÓN
// ==============================

botonDesbloquear.addEventListener(
    "click",
    () => {

        const combinacionIngresada =
            combinacionActual.join("");

        const combinacionEsperada =
            combinacionCorrecta.join("");


        if (
            combinacionIngresada ===
            combinacionEsperada
        ) {

            mensajeError.textContent =
                "Correcto... ♥";


            setTimeout(() => {

                pantallaInicio.classList.add(
                    "oculto"
                );

                pantallaBusqueda.classList.remove(
                    "oculto"
                );

                iniciarPista();

            }, 700);


        } else {

            mensajeError.textContent =
                "Mmm... esa no parece ser nuestra fecha. Inténtelo otra vez. 🤭";
        }

    }
);



// ==============================
// LINTERNA
// ==============================

function moverLinterna(x, y) {

    const rectangulo =
        pantallaBusqueda.getBoundingClientRect();


    const posicionX =
        x - rectangulo.left;

    const posicionY =
        y - rectangulo.top;


    const xLimitada =
        Math.max(
            0,
            Math.min(
                rectangulo.width,
                posicionX
            )
        );


    const yLimitada =
        Math.max(
            0,
            Math.min(
                rectangulo.height,
                posicionY
            )
        );


    pantallaBusqueda.style.setProperty(
        "--x",
        `${xLimitada}px`
    );

    pantallaBusqueda.style.setProperty(
        "--y",
        `${yLimitada}px`
    );


    comprobarCaja(x, y);
}



// ==============================
// DETECTAR CAJA
// ==============================

let cajaDescubierta = false;


function comprobarCaja(x, y) {

    if (cajaDescubierta) {
        return;
    }


    const caja =
        regaloEscondido.getBoundingClientRect();


    const centroX =
        caja.left +
        caja.width / 2;

    const centroY =
        caja.top +
        caja.height / 2;


    const distancia =
        Math.hypot(
            x - centroX,
            y - centroY
        );


    if (distancia < 95) {

        cajaDescubierta = true;

        regaloEscondido.classList.add(
            "descubierto"
        );

        pistaInferior.textContent =
            "La encontró... ♥";
    }
}



// ==============================
// MOVIMIENTO DE LINTERNA
// ==============================

pantallaBusqueda.addEventListener(
    "pointermove",
    (evento) => {

        moverLinterna(
            evento.clientX,
            evento.clientY
        );
    }
);


pantallaBusqueda.addEventListener(
    "pointerdown",
    (evento) => {

        moverLinterna(
            evento.clientX,
            evento.clientY
        );
    }
);



// ==============================
// PISTA
// ==============================

let temporizadorPista;


function iniciarPista() {

    clearTimeout(
        temporizadorPista
    );


    temporizadorPista =
        setTimeout(() => {

            if (!cajaDescubierta) {

                pistaInferior.textContent =
                    "Una pequeña pista: Busque un poco más abajo... 🤭";
            }

        }, 12000);
}



// ==============================
// PASAR A CAJA ENCONTRADA
// ==============================

const botonEncontreRegalo =
    document.getElementById(
        "encontre-regalo"
    );


botonEncontreRegalo.addEventListener(
    "click",
    () => {

        pantallaBusqueda.classList.add(
            "oculto"
        );

        pantallaRegalo.classList.remove(
            "oculto"
        );
    }
);



// ==============================
// ABRIR PRIMERA CAJA
// ==============================

const botonAbrirPrimeraCaja =
    document.getElementById(
        "abrir-primera-caja"
    );

const cajaPrincipal =
    document.getElementById(
        "caja-principal"
    );


botonAbrirPrimeraCaja.addEventListener(
    "click",
    () => {

        cajaPrincipal.classList.add(
            "abierta"
        );

        botonAbrirPrimeraCaja.classList.add(
            "ocultar-boton"
        );
    }
);



// ==============================
// SEGUNDA CAJA
// ==============================

const segundaCaja =
    document.getElementById(
        "segunda-caja"
    );

const sobreSecreto =
    document.getElementById(
        "sobre-secreto"
    );

const cartaSecreta =
    document.getElementById(
        "carta-secreta"
    );


let segundaCajaSeleccionada = false;
let segundaCajaAbierta = false;



// ==============================
// MENSAJE DE SEGUNDA CAJA
// ==============================

function crearMensajeSegundaCaja() {

    let mensaje =
        document.getElementById(
            "mensaje-segunda-caja"
        );


    if (!mensaje) {

        mensaje =
            document.createElement("p");

        mensaje.className =
            "mensaje-segunda-caja";

        mensaje.id =
            "mensaje-segunda-caja";


        const contenidoRegalo =
            document.querySelector(
                ".contenido-regalo"
            );


        contenidoRegalo.appendChild(
            mensaje
        );
    }


    return mensaje;
}



// ==============================
// INTERACTUAR CON SEGUNDA CAJA
// ==============================

function seleccionarSegundaCaja() {

    // Primer clic:
    // acercar la segunda cajita

    if (!segundaCajaSeleccionada) {

        segundaCajaSeleccionada = true;


        segundaCaja.classList.add(
            "seleccionada"
        );


        const mensaje =
            crearMensajeSegundaCaja();


        mensaje.textContent =
            "Parece que todavía hay algo más... ♥";


        setTimeout(() => {

            mensaje.classList.add(
                "visible"
            );

        }, 250);


        return;
    }


    // Segundo clic:
    // abrir la cajita

    if (!segundaCajaAbierta) {

        segundaCajaAbierta = true;


        segundaCaja.classList.add(
            "abierta"
        );


        const mensaje =
            crearMensajeSegundaCaja();


        mensaje.textContent =
            "Creo que esto sí era lo que estaba escondido... ♥";


        return;
    }
}



// ==============================
// CLIC SEGUNDA CAJA
// ==============================

segundaCaja.addEventListener(
    "click",
    (evento) => {

        if (
            segundaCajaAbierta &&
            sobreSecreto &&
            sobreSecreto.contains(
                evento.target
            )
        ) {

            return;
        }


        seleccionarSegundaCaja();
    }
);



// ==============================
// TECLADO SEGUNDA CAJA
// ==============================

segundaCaja.addEventListener(
    "keydown",
    (evento) => {

        if (
            evento.key === "Enter" ||
            evento.key === " "
        ) {

            evento.preventDefault();

            seleccionarSegundaCaja();
        }
    }
);



// ==============================
// ABRIR SOBRE
// ==============================

let sobreAbierto = false;


function abrirSobre(evento) {

    if (evento) {

        evento.preventDefault();

        evento.stopPropagation();
    }


    if (sobreAbierto) {
        return;
    }


    if (!segundaCajaAbierta) {
        return;
    }


    sobreAbierto = true;


    sobreSecreto.classList.add(
        "abriendo"
    );


    setTimeout(() => {

        sobreSecreto.classList.add(
            "abierto"
        );

    }, 350);


    setTimeout(() => {

        if (!cartaSecreta) {
            return;
        }


        document.body.appendChild(
            cartaSecreta
        );


        void cartaSecreta.offsetWidth;


        cartaSecreta.classList.add(
            "carta-visible"
        );

    }, 700);
}



// ==============================
// CLICK EN SOBRE
// ==============================

if (sobreSecreto) {

    sobreSecreto.addEventListener(
        "click",
        abrirSobre
    );


    sobreSecreto.addEventListener(
        "keydown",
        (evento) => {

            if (
                evento.key === "Enter" ||
                evento.key === " "
            ) {

                abrirSobre(evento);
            }
        }
    );
}



// ==============================
// PASAR DE CARTA A CUPONES
// ==============================

const botonVerCupones =
    document.getElementById(
        "ver-cupones"
    );


if (botonVerCupones) {

    botonVerCupones.addEventListener(
        "click",
        () => {


            cartaSecreta.classList.add(
                "saliendo-carta"
            );


            setTimeout(() => {


                pantallaRegalo.classList.add(
                    "oculto"
                );


                cartaSecreta.classList.remove(
                    "carta-visible"
                );


                cartaSecreta.classList.remove(
                    "saliendo-carta"
                );


                cartaSecreta.style.display =
                    "none";


                pantallaCupones.classList.remove(
                    "oculto"
                );


                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 450);
        }
    );
}



// ==============================
// CANJEAR CUPONES
// ==============================

const botonesCanjear =
    document.querySelectorAll(
        ".canjear-cupon"
    );


botonesCanjear.forEach((boton) => {

    boton.addEventListener(
        "click",
        () => {

            const cupon =
                boton.closest(".cupon");


            if (!cupon) {
                return;
            }


            if (
                cupon.classList.contains(
                    "canjeado"
                )
            ) {

                return;
            }


            cupon.classList.add(
                "canjeado"
            );


            boton.textContent =
                "Canjeado";
        }
    );

});



// ==============================
// ABRIR DE NUEVO
// ==============================

const botonAbrirDeNuevo =
    document.getElementById(
        "abrir-de-nuevo"
    );


if (botonAbrirDeNuevo) {

    botonAbrirDeNuevo.addEventListener(
        "click",
        () => {

            reiniciarExperiencia();
        }
    );
}



// ==============================
// REINICIAR LA EXPERIENCIA
// ==============================

function reiniciarExperiencia() {

    // --------------------------
    // REINICIAR CUPONES
    // --------------------------

    document
        .querySelectorAll(".cupon")
        .forEach((cupon) => {

            cupon.classList.remove(
                "canjeado"
            );
        });


    document
        .querySelectorAll(
            ".canjear-cupon"
        )
        .forEach((boton) => {

            boton.textContent =
                "Canjear este cupón";
        });



    // --------------------------
    // OCULTAR CUPONES
    // --------------------------

    pantallaCupones.classList.add(
        "oculto"
    );



    // --------------------------
    // REINICIAR CANDADO
    // --------------------------

    combinacionActual =
        [0, 0, 0, 0, 0, 0];


    combinacionActual.forEach(
        (_, posicion) => {

            actualizarDigito(
                posicion
            );
        }
    );


    mensajeError.textContent =
        "";



    // --------------------------
    // REINICIAR BÚSQUEDA
    // --------------------------

    cajaDescubierta = false;


    regaloEscondido.classList.remove(
        "descubierto"
    );


    pistaInferior.textContent =
        "Hay algo escondido en la oscuridad...";


    clearTimeout(
        temporizadorPista
    );


    pantallaBusqueda.style.setProperty(
        "--x",
        "-300px"
    );


    pantallaBusqueda.style.setProperty(
        "--y",
        "-300px"
    );



    // --------------------------
    // REINICIAR PRIMERA CAJA
    // --------------------------

    cajaPrincipal.classList.remove(
        "abierta"
    );


    botonAbrirPrimeraCaja.classList.remove(
        "ocultar-boton"
    );



    // --------------------------
    // REINICIAR SEGUNDA CAJA
    // --------------------------

    segundaCajaSeleccionada =
        false;

    segundaCajaAbierta =
        false;


    segundaCaja.classList.remove(
        "seleccionada"
    );

    segundaCaja.classList.remove(
        "abierta"
    );



    // --------------------------
    // REINICIAR SOBRE
    // --------------------------

    sobreAbierto =
        false;


    sobreSecreto.classList.remove(
        "abriendo"
    );

    sobreSecreto.classList.remove(
        "abierto"
    );



    // --------------------------
    // REINICIAR MENSAJE
    // --------------------------

    const mensajeSegundaCaja =
        document.getElementById(
            "mensaje-segunda-caja"
        );


    if (mensajeSegundaCaja) {

        mensajeSegundaCaja.remove();
    }



    // --------------------------
    // REINICIAR CARTA
    // --------------------------

    cartaSecreta.classList.remove(
        "carta-visible"
    );

    cartaSecreta.classList.remove(
        "saliendo-carta"
    );


    cartaSecreta.style.display =
        "";

    sobreSecreto.prepend(
        cartaSecreta
    );



    // --------------------------
    // OCULTAR PANTALLAS
    // --------------------------

    pantallaBusqueda.classList.add(
        "oculto"
    );


    pantallaRegalo.classList.add(
        "oculto"
    );



    // --------------------------
    // VOLVER AL INICIO
    // --------------------------

    pantallaInicio.classList.remove(
        "oculto"
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
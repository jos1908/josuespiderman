// 🔴 DETENER TODO AUDIO
function detenerTodo() {
  let audios = document.querySelectorAll("audio");
  audios.forEach(a => {
    a.pause();
    a.currentTime = 0;
  });
}

// 🔴 CERRAR CARTAS
function cerrarCartas() {
  let c2 = document.getElementById("carta2");
  let c3 = document.getElementById("carta3");

  c2.classList.remove("activa");
  c3.classList.remove("activa");

  c2.innerHTML = "";
  c3.innerHTML = "";
}

// -------- EFECTO MAQUINA --------
function escribirMaquina(texto, contenedor, velocidad = 88) {
  let i = 0;
  contenedor.innerHTML = ""; // 🔥 limpia antes de escribir

  function escribir() {
    if (i < texto.length) {
      contenedor.innerHTML += texto.charAt(i);
      i++;
      setTimeout(escribir, velocidad);
    }
  }

  escribir();
}

// -------- LYRICS PRO (REEMPLAZA TEXTO) --------
function escribirLyricsPro(id, partes) {
  let carta = document.getElementById(id);

  partes.forEach(parte => {
    setTimeout(() => {

      // 🔥 BORRA LO ANTERIOR
      carta.innerHTML = "";

      // 🔥 ESCRIBE NUEVO TEXTO
      escribirMaquina(
        parte.texto,
        carta,
        parte.velocidad || 65
      );

    }, parte.tiempo);
  });
}

// -------- GIF 1 --------
function reproducir1() {
  detenerTodo();
  cerrarCartas();
  document.getElementById("audio1").play();
}

// -------- GIF 2 --------
function toggleGif2() {
  let carta = document.getElementById("carta2");

  if (carta.classList.contains("activa")) {
    carta.classList.remove("activa");
    detenerTodo();
    carta.innerHTML = "";
    return;
  }

  detenerTodo();
  cerrarCartas();

  document.getElementById("audio2").play();
  carta.classList.add("activa");

  escribirMaquina(
`💌 Hola,me llamo Peter Parker.

tengo algo que decirte que va a sonar a locura. Pero es la verdad, y sé que me vas a creer, porque eres muy buena notando cuando miento. Solíamos conocernos. Estábamos juntos.

Pero algo malo iba a pasar en el mundo. Y la única forma de pararlo era hacer que todos me olvidaran, incluyéndote a ti.

Porque no soy solo Peter Parker. Soy Spider-Man.

Quizás nunca te lea esto. Quizás solo estoy escribiendo esto para mí. Quizás esa sea mi responsabilidad, vivir solo con la verdad.

Pero la verdad es que te amo. Y espero que, en el fondo, algo dentro de ti recuerde que también me amas..`,
    carta,
    51
  );
}

// -------- GIF 3 (SINCRONIZADO) --------
function toggleGif3() {
  let carta = document.getElementById("carta3");
  let audio = document.getElementById("audio3");

  if (carta.classList.contains("activa")) {
    carta.classList.remove("activa");
    detenerTodo();
    carta.innerHTML = "";
    return;
  }

  detenerTodo();
  cerrarCartas();

  carta.classList.add("activa");

  audio.currentTime = 0;
  audio.play();

  escribirLyricsPro("carta3", [ 
    { tiempo: 1500, texto: "TOMÉ UNA DECISIÓN... PERDÓNAME", velocidad: 90 },
    { tiempo: 17000, texto: "PERDÍ A ALGUIEN...", velocidad: 70 },
    { tiempo: 22000, texto: "Y AÚN ESTARÍA AQUÍ SI NO FUERA POR MÍ...", velocidad: 50 },
    { tiempo: 29000, texto: "NO TE DI ESA CARTA PORQUE NO QUERÍA QUE TE PASARA NADA PARECIDO...", velocidad: 55 },
    { tiempo: 39000, texto: "ERES LO MÁS IMPORTANTE PARA MÍ...", velocidad: 45 },
    { tiempo: 43000, texto: "Y ESTUVE TRATANDO DE VIVIR MI VIDA SIN TI PERO...", velocidad: 65 },
    { tiempo: 48000, texto: "NO PUEDO... NO SOY TAN FUERTE...", velocidad: 100 }
  ]);
}
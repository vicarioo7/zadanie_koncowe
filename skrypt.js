function zmienObraz(miniatura) {
    document.getElementById("obrazGlowny").src = miniatura.src;
}

function otworzOkno() {
    document.getElementById("okno").style.display = "block";
    document.getElementById("obrazOkno").src = document.getElementById("obrazGlowny").src;
}

function zamknijOkno() {
    document.getElementById("okno").style.display = "none";
}

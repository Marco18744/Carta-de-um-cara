const presente = document.getElementById("presente");
const envelope = document.getElementById("envelope");
const carta = document.getElementById("carta");

presente.addEventListener("click", () => {
    presente.style.display = "none";
    envelope.classList.remove("escondido");
});

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    carta.classList.remove("escondido");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

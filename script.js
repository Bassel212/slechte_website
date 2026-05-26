var x = 0;

console.log("PowerZone geladen");

function startDingen() {
    console.log("start");

    // Fix: the old startup ran heavy calculations and three mousemove listeners.
    // This keeps the page lighter while preserving a small interactive effect.
    setTimeout(function () {
        var kleinPlaatje = document.querySelector(".kleinPlaatje");
        if (kleinPlaatje) {
            kleinPlaatje.style.width = "310px";
        }
    }, 700);

    document.addEventListener("mousemove", function () {
        x++;
        if (x === 9000) {
            console.log("veel muis");
        }
    });
}

function toonMelding() {
    alert("Welkom bij PowerZone Gym");
}

function kopen(naam) {
    console.log("gekocht " + naam);
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    document.getElementById("keuze").value = "Ik wil sporten";
}

function meer(n) {
    if (n == 1) {
        alert("Rico is trainer");
    }
    if (n == 2) {
        alert("Sara is trainer");
    }
    if (n == 3) {
        alert("Mo is trainer");
    }
}

function checkFormulier() {
    var naam = document.getElementById("naam").value.trim();
    var email = document.getElementById("email").value.trim();
    var emailBevestiging = document.getElementById("emailBevestiging").value.trim();
    var bericht = document.getElementById("bericht").value.trim();
    var fout = document.getElementById("fout");

    // Fix: the old message area used the same light color for text and background.
    // Resetting styles first makes each new validation message readable.
    fout.innerHTML = "";
    fout.style.background = "transparent";
    fout.style.color = "#b00020";
    fout.style.padding = "0";

    if (naam === "") {
        fout.innerHTML = "Vul je naam in.";
        fout.style.background = "red";
        fout.style.padding = "8px";
        return false;
    }

    // Fix: invalid email previously showed an error but still continued the function.
    if (email.indexOf("@") < 1) {
        fout.innerHTML = "Vul een geldig e-mailadres in.";
        fout.style.background = "red";
        fout.style.padding = "8px";
        return false;
    }

    // Fix: the confirmation field was missing from validation, so mismatches were ignored.
    if (email !== emailBevestiging) {
        fout.innerHTML = "De e-mailadressen zijn niet gelijk.";
        fout.style.background = "red";
        fout.style.padding = "8px";
        return false;
    }

    if (bericht.length < 3) {
        fout.innerHTML = "Je bericht is te kort.";
        fout.style.background = "red";
        fout.style.padding = "8px";
        return false;
    }

    // Fix: there is no backend yet, so show a clear success message instead of a vague alert.
    fout.innerHTML = "Formulier ziet er goed uit en is klaar om later te koppelen aan een backend.";
    fout.style.background = "#d4edda";
    fout.style.color = "#155724";
    fout.style.padding = "8px";
    return false;
}

window.onscroll = function () {
    // Fix: random footer z-index caused visual flicker while scrolling.
    var heroTekst = document.querySelector(".heroTekst");
    if (heroTekst) {
        heroTekst.style.top = (100 + Math.min(window.scrollY / 8, 40)) + "px";
    }
};

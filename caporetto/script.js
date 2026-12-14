
"use strict";

// Funzione per caricare i file JSON
function caricaJSON(file, callback) {

    let xhr = new XMLHttpRequest();

    xhr.open("GET", file, true);

    xhr.onload = function() {

        if (xhr.status === 200) {

            let dati = JSON.parse(xhr.responseText);

            callback(dati);

        } else {
            console.log("Errore nel caricamento: " + file);
        }
    };

    xhr.onerror = function() {
        console.log("Errore di connessione");
    };

    xhr.send();
}

// Caricamento dati generali
// Caricamento dati generali
caricaJSON("dati1GM.json", function(dati) {

    let contenitore = document.getElementById("datiGenerali");

    contenitore.innerHTML = "";

    for (let chiave in dati) {

        let div = document.createElement("div");

        div.className = "card";

        let titolo = document.createElement("h3");
        titolo.textContent = chiave;

        let testo = document.createElement("p");
        testo.textContent = dati[chiave];

        div.appendChild(titolo);
        div.appendChild(testo);

        contenitore.appendChild(div);
    }
});

// Caricamento perdite
caricaJSON("morti1GM.json", function(dati) {

    let select = document.getElementById("nazione");

    dati.forEach(function(item) {

        let opzione = document.createElement("option");

        opzione.value = item.nazione;
        opzione.textContent = item.nazione;

        select.appendChild(opzione);
    });

    mostraPerdite(dati);
    
    select.addEventListener("change", function() {
        mostraPerdite(dati);
    });
});

// Funzione per mostrare le perdite
function mostraPerdite(dati) {

    let nazione = document.getElementById("nazione").value;

    let tabella = `
        <table>
            <tr>
                <th>Nazione</th>
                <th>Perdite</th>
            </tr>
    `;

    dati.forEach(function(item) {

        if (nazione === "" || item.nazione === nazione) {

            tabella += `
                <tr>
                    <td>${item.nazione}</td>
                    <td>${item.perdite}</td>
                </tr>
            `;
        }
    });

    tabella += "</table>";

    document.getElementById("tabellaPerdite").innerHTML = tabella;
}

// Caricamento cronologia
caricaJSON("cronologia_caporetto.json", function(dati) {

    let select = document.getElementById("evento");

    dati.forEach(function(item, index) {

        let opzione = document.createElement("option");

        opzione.value = index;
        opzione.textContent = item.data;

        select.appendChild(opzione);
    });

    select.addEventListener("change", function() {

        let evento = dati[this.value];

        if (evento) {

            document.getElementById("dettaglioEvento").innerHTML = `
                <h3>${evento.data}</h3>
                <p>${evento.descrizione}</p>
            `;
        }
    });
});

function pokazSekcje(id){

document.getElementById("sekcja1").style.display="none";
document.getElementById("sekcja2").style.display="none";
document.getElementById("sekcja3").style.display="none";

document.getElementById(id).style.display="block";

}

function szukajSmoka(){

let smok = document.getElementById("listaSmokow").value;
let tabela = document.getElementById("tabela");

let dane = {
"Smok czerwony": ["25 m", "8 m"],
"Smok wielki": ["40 m", "15 m"],
"Skrzydlaty łaciaty": ["18 m", "10 m"]
};

let wiersz = "<tr><td>"+smok+"</td><td>"+dane[smok][0]+"</td><td>"+dane[smok][1]+"</td></tr>";

tabela.innerHTML += wiersz;

}
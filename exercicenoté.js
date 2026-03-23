//exercice noté
var prénom = "Isha"
var notes = [12,14,10,20,17,11,13,18]
var total = 0

function calculerMoyenne(notes) {
    var total = 0;
    for (var i = 0; i < notes.length; i++){
    total += notes[i];
    }
    var moyenne = total / notes.length;
    return moyenne;
}

var moyenne = calculerMoyenne(notes);
console.log("La moyenne de " + prénom + " est : " + moyenne.toFixed(1));




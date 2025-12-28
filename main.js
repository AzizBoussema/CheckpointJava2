// Fonctions de manipulation de chaînes :

// Inverser une chaîne : Écrire une fonction qui inverse une chaîne donnée.
// Compter les caractères : Créez une fonction qui compte le nombre de caractères dans une chaîne.
// Mettez en majuscules les mots : Mettez en place une fonction qui met en majuscules la première lettre de chaque mot d’une phrase.

// ---------------------------------------------------------

// Inverser une chaine

function Inverser(Car) {
     var retourCar = "";
     for (var i = Car.length - 1; i >= 0 ; i--) {
        retourCar = retourCar + Car[i];
     }
     return retourCar;
}
console.log(Inverser("helloworld"));

// ----------------------------------------------------------

// Compter les caractères 

function nbr(Car) {
    return Car.length;
}
console.log(nbr("helloworld"))

// ----------------------------------------------------------

// Mettez en majuscules les mots 

function MajWord(phrase) {
    var words = phrase.split(" ");
    var result = [];
for (var i = 0; i < words.length; i++) {
    var word = words [i];
    result.push(word[0].toUpperCase()+ word.slice(1));

}
return result.join(" ");
}
console.log(MajWord("bonjour tout le monde"));
// -----------------------------------------------------------

// Fonctions du tableau :

// Trouver le maximum et le minimum : Écrivez des fonctions pour trouver les valeurs maximales et minimales dans un tableau de nombres.
// Somme de tableaux : Créez une fonction qui calcule la somme de tous les éléments d’un tableau.
// Tableau de filtres : implémenter une fonction qui filtre les éléments d’un tableau en fonction d’une condition donnée.

// Trouver le maximum et le minimum

function MaxMin(tab) {
    var Min = tab [0];
    var Max = tab [0];

for (var i = 1; i < tab.length ; i++) {
    if (tab[i] < Min) Min = tab[i];
    if (tab[i] > Max) Max = tab[i];
}

return { min: Min, max: Max };

}
console.log(MaxMin([1, 8, 9, 7, 10, 25, 5, 6]));

// -------------------------------------------------------------

// Somme de tableaux


var tab = [1, 5, 8, 9, 11];

function sum(arr) {
var sum = 0;
for (var i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
}
return sum;
}
console.log(sum(tab));

// -------------------------------------------------------------

// Tableau de filtres 

var tab = [8, 5, 7, 4, 1];

function filtreTab(tab){
    var tabfilter = [];
    for (var elt of tab) {
        if (elt % 2 === 0) {
            tabfilter.push(elt);
        }
    }  
    return tabfilter;
}
console.log(filtreTab(tab));

// -------------------------------------------------------------

// Fonctions mathématiques :

// Factorielle : Écrivez une fonction pour calculer la factorielle d’un nombre donné.
// Vérification des nombres premiers : Créez une fonction pour vérifier si un nombre est premier ou non.
// Suite de Fibonacci : Implémenter une fonction pour générer la suite de Fibonacci jusqu’à un nombre donné de termes. (recherche sur internet)

// Factorielle
function factoriel(n){
    if (n < 0) {
        return 
    }

    if (n===0 || n===1) return 1
    var fact = 1
    while (n > 1){
        fact = fact * n;
        n--;

    }
    return fact
}
console.log(factoriel(5))

// -------------------------------------------------------------

// Vérification des nombres premiers

function premier(nbr) {
    if (nbr <= 1) return false;
    for (var i = 2; i <= Math.sqrt(nbr); i++){
if (nbr % i === 0) return false;
    } 
    return true;
}
console.log(premier(2))

// -------------------------------------------------------------

// Suite de Fibonacci
function Fibonacci (n) {
    var tab = [0, 1];
    if (n === 0) return [0];
    if (n === 1) return tab;

    for (var i = 2; i <= n; i++) {
        tab[i] = tab [i - 1] + tab [i - 2]
    }
    return tab
}
console.log(Fibonacci(10))

// -------------------------------------------------------------
const prompt = require('prompt-sync')();

function todolist(){
    console.log("=== To-Do List === ");
    console.log("1. Afficher les tâches \n 2. Ajouter une tâche \n 3. Rechercher une tâche \n 4. Modifier une tâche \n 5. Supprimer une tâche \n 6. Marquer une tâche comme terminée \n 7. Afficher tâches terminées / en attente \n 0. Quitter ");
}todolist();
let tableau=[];
let id=1;
let isdone="en attente";
function Afficher(){
    for(let i=0;i<tableau.length;i++){
        let tache =tableau[i];
        console.log(tache.id,":",tache);
    }

}
function Ajouter(){
    let titre =prompt("entrer le titre de description de tache ");
    let description =prompt("entrer la description de tache ");
    let object={ id:id++,titre:titre,description:description,isdone};
    tableau.push(object)
console.log("tache ajoute ",object);
console.log("Tâche ajoutée avec succès ! ");
}

function Rechercher(){
    let Recherche=prompt("entrer le titre de recherche ");
    for(let tach of tableau){
        if (tach.titre==Recherche)
            console.log(tach.titre);
    }
}
function Modifier(){
    let id=prompt("entrer ton id de tache ");
    let modifie=prompt("entrer la nouvelle modification description");
    for(let obj of tableau){
        if(obj.id==id){
            obj.description=modifie;
        }
    }
}
function Supprimer(){
    let nouveauTitre =+prompt("entrer id de tache supprimer ");
 for(let i=0;i<tableau.length;i++){

    if(tableau[i].id===nouveauTitre){
        tableau.splice(i);
       
    }
 }
}
function changeStatu(){
let statu =prompt("entrer les taches terminee ou en attente :");
for(let i=0;i<tableau.length;i++){
    if(tableau[i].isdone=statu){
    }
}
}
function fin(A){
    console.log("Quitter")
    return A;
}
(function debut(){
    let option;
do{
     option=+prompt("entrer le nombre de tache :");
    switch(option){
            
        case 1 :
            Afficher();
            break;
            case 2 :
            Ajouter();
            break;
            case 3 :
            Rechercher();
            break;
            case 4 :
            Modifier();
            break;
            case 5 :
            Supprimer();
            break;
            case 6 :
            changeStatu();
            break;
            case 7 :
         
            break;
            case 0:
            fin();
            break;
            default:
                console.log("option invalide");
    }
}
while(option !== 0);
})();

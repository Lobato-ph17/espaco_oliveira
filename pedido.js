const marmitaG = 25;
const marmitaP = 20;
const addBatata = 3;


function calcularItem(preco, quantidade, quantidadeBatatas = 0){
    
    return preco * quantidade + (quantidadeBatatas * addBatata);
}

const itemG = calcularItem(marmitaG, 2);
const itemP = calcularItem(marmitaP, 1, 1)

const total = itemG + itemP; 

console.log(total); 
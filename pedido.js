const precos = {
    pratoNormal: 25,
    pratoEspecial: 35, 
    marmitaP: 20,
    marmitaG: 25,
    marmitaMistaP: 23, 
    marmitaMistaG: 28,
    addBatata: 3,
    marmitaEspecial: 35

}

function calcularItem(preco, quantidade, quantidadeBatatas = 0){
    
    return preco * quantidade + (quantidadeBatatas * precos.addBatata);
}

const itemEspecial = calcularItem(precos.marmitaEspecial, 1);
const itemMistaP = calcularItem(precos.marmitaMistaP, 2);
const itemPrato = calcularItem(precos.pratoNormal, 1, 1);

const total = itemEspecial + itemP + itemPrato;

console.log(total); 
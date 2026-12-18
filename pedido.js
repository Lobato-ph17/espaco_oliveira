const precos = {
  pratoNormal: 25,
  pratoEspecial: 35,
  marmitaP: 20,
  marmitaG: 25,
  marmitaMistaP: 23,
  marmitaMistaG: 28,
  addBatata: 3,
  marmitaEspecial: 35,
};

function calcularItem(preco, quantidade, quantidadeBatatas = 0) {
  return preco * quantidade + quantidadeBatatas * precos.addBatata;
}

const pedido = [
  { produto: "marmitaEspecial", quantidade: 1, batatas: 0 },
  { produto: "marmitaMistaP", quantidade: 2, batatas: 0 },
  { produto: "pratoNormal", quantidade: 1, batatas: 1 },
];

function calcularPedido(pedido) {
  let total = 0;

  for (const item of pedido) {
    const preco = precos[item.produto];
    total += calcularItem(preco, item.quantidade, item.batatas);
  }
  return total;
}

function imprimirComanda(pedido) {
  console.log("Espaço Oliveira");

  for (const item of pedido) {
    if (item.batatas > 0) {
      console.log(
        `${item.quantidade} x ${item.produto} + ${item.batatas} batata(s) `,
      );
    } else {
      console.log(`${item.quantidade} x ${item.produto}`);
    }
  }
  console.log(`Total: R$ ${calcularPedido(pedido)}`);
}

imprimirComanda(pedido);


const carnes = {
  fileFrango: { nome: "Filé de frango", especial: false },
  coxinha:    { nome: "Coxinha",        especial: false },
  figado:     { nome: "Fígado",         especial: false },
  picanha:    { nome: "Picanha",        especial: true },
  peixe:      { nome: "Peixe",          especial: true },
};

const cardapioDoDia = ["fileFrango", "figado", "picanha"];
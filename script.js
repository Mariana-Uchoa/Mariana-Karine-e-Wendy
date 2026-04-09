const telefone = "5561999999999"; 
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
let produtoAtual = "";

// Listas
const adicionaisLista = ["Leite em pó","Banana","Confete","Bolinha de cereal","Granola","Amendoim granulado","Paçoca","Gota de chocolate","Chocolate granulado","Palito biju","Marshmellow"];
const coberturasLista = ["Chocolate","Abacaxi","Morango","Leite condensado","Kiwi","Caramelo","Maracujá"];
const extrasLista = [{nome:"Nutella",preco:5},{nome:"Creme de ninho",preco:4},{nome:"Bombom Ouro Branco",preco:3},{nome:"Morango",preco:2.5},{nome:"Ovomaltine",preco:4}];

// Abrir modal
function abrirProduto(nome,img,precoBase){
  produtoAtual = nome;
  document.getElementById("produtoNome").innerText = nome;
  document.getElementById("modalImg").src = img;
  document.getElementById("tamanho").value = "";
  document.querySelectorAll("#adicionais input, #coberturas input, #extras input").forEach(i=>i.checked=false);
  document.getElementById("obs").value="";
  document.getElementById("modal").style.display = "block";
  render();
}

// Fechar modal
function fecharModal(){document.getElementById("modal").style.display = "none";}

// Renderizar adicionais
function render(){
  document.getElementById("adicionais").innerHTML = adicionaisLista.map(i=>`<label><input type="checkbox" value="${i}">${i}</label>`).join("");
  document.getElementById("coberturas").innerHTML = coberturasLista.map(i=>`<label><input type="checkbox" value="${i}">${i}</label>`).join("");
  document.getElementById("extras").innerHTML = extrasLista.map(i=>`<label><input type="checkbox" data-preco="${i.preco}" value="${i.nome}">${i.nome} + R$${i.preco}</label>`).join("");
}

// Adicionar ao carrinho
function adicionar(){
  let tamanho = document.getElementById("tamanho").value;
  if(!tamanho) return alert("Escolha o tamanho");
  let preco = Number(tamanho);
  let adicionais = Array.from(document.querySelectorAll("#adicionais input:checked")).map(e=>e.value);
  let coberturas = Array.from(document.querySelectorAll("#coberturas input:checked")).map(e=>e.value);
  document.querySelectorAll("#extras input:checked").forEach(e=>preco+=Number(e.dataset.preco));
  let obs = document.getElementById("obs").value;
  carrinho.push({nome:produtoAtual,tamanho,adicionais,coberturas,obs,preco});
  localStorage.setItem("carrinho",JSON.stringify(carrinho));
  atualizar();
  fecharModal();
  // Bounce animation
  let carr = document.getElementById("carrinho");
  carr.classList.remove("bounce");
  void carr.offsetWidth;
  carr.classList.add("bounce");
}

// Atualizar carrinho
function atualizar(){
  let lista=document.getElementById("lista"); lista.innerHTML=""; let total=0;
  carrinho.forEach((i,index)=>{
    total+=i.preco;
    let li=document.createElement("li");
    li.innerHTML=`${i.nome} - R$${i.preco.toFixed(2)} <button onclick="remover(${index})">❌</button>`;
    lista.appendChild(li);
  });
  document.getElementById("total").innerText=total.toFixed(2);
}

// Remover produto
function remover(index){
  carrinho.splice(index,1);
  localStorage.setItem("carrinho",JSON.stringify(carrinho));
  atualizar();
}

// Enviar pedido WhatsApp
function finalizar(){
  if(carrinho.length==0){alert("Carrinho vazio!");return;}
  let msg="Pedido:\n";
  carrinho.forEach(i=>{
    msg+=`${i.nome} - R$${i.preco.toFixed(2)}\nTamanho:${i.tamanho}\nAdicionais:${i.adicionais.join(", ")}\nCoberturas:${i.coberturas.join(", ")}\nObservações:${i.obs}\n\n`;
  });
  window.open(`https://wa.me/${telefone}?text=${encodeURIComponent(msg)}`);
}

atualizar();
document.getElementById('formulario').addEventListener('submit', function(event) {
   event.preventDefault();
   let valor = parseFloat(document.getElementById('valor').value);
   let pagamento = document.getElementById('pagamento').value;
   let desconto = 0;
   let valorFinal = 0;
   if (pagamento === 'dinheiro') {
       desconto = valor * 0.10;
       valorFinal = valor - desconto;
   } else if (pagamento === 'debito') {
       desconto = valor * 0.05;
       valorFinal = valor - desconto;
   } else if (pagamento === 'credito') {
       valorFinal = valor;
   }
   document.getElementById('resultado').innerHTML = `<strong>Valor final: ${valorFinal.toFixed(2)}</strong>`;
});
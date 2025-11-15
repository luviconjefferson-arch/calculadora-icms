function calcularCreditoICMS() {
  const rbt12 = parseFloat(document.getElementById('rbt12').value);
  if (isNaN(rbt12)) {
    document.getElementById('resultado').innerText = "⚠️ Preencha a receita bruta corretamente.";
    return;
  }

  let aliquotaNominal, parcelaDeduzir, percentualICMS;

  if (rbt12 <= 180000) {
    aliquotaNominal = 0.04;
    parcelaDeduzir = 0;
    percentualICMS = 0.34;
  } else if (rbt12 <= 360000) {
    aliquotaNominal = 0.073;
    parcelaDeduzir = 5940;
    percentualICMS = 0.34;
  } else if (rbt12 <= 720000) {
    aliquotaNominal = 0.095;
    parcelaDeduzir = 13860;
    percentualICMS = 0.335;
  } else if (rbt12 <= 1800000) {
    aliquotaNominal = 0.107;
    parcelaDeduzir = 22500;
    percentualICMS = 0.335;
  } else if (rbt12 <= 3600000) {
    aliquotaNominal = 0.143;
    parcelaDeduzir = 87300;
    percentualICMS = 0.335;
  } else if (rbt12 <= 4800000) {
    aliquotaNominal = 0.19;
    parcelaDeduzir = 378000;
    percentualICMS = 0.335;
  } else {
    document.getElementById('resultado').innerText = "⚠️ Receita acima do limite do Simples Nacional.";
    return;
  }

  const aliquotaEfetiva = ((rbt12 * aliquotaNominal) - parcelaDeduzir) / rbt12;
  const creditoICMS = aliquotaEfetiva * percentualICMS * 100;

  document.getElementById('resultado').innerText =
    `✅ Crédito de ICMS possível: ${creditoICMS.toFixed(2)}%`;
}

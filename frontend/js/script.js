const dlg = document.getElementById('visualizador');
const grande = dlg.querySelector('img');
document.querySelectorAll('.galeria button, .projeto button').forEach(function (botao) {
  botao.addEventListener('click', function () {
    const foto = botao.querySelector('img');
    grande.src = foto.src;
    grande.alt = foto.alt;
    dlg.showModal();
  });
});
dlg.addEventListener('click', function () { dlg.close(); });

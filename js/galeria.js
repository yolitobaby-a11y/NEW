// galeria.js - funciones del modal de la galería

function abrirModal(titulo, emoji, texto) {
  document.getElementById('modal-titulo').textContent = titulo;
  document.getElementById('modal-emoji').textContent = emoji;
  document.getElementById('modal-texto').textContent = texto;

  var modal = document.getElementById('modal');
  modal.classList.add('activo');
}

function cerrarModal() {
  var modal = document.getElementById('modal');
  modal.classList.remove('activo');
}

// cerrar modal si hacen clic fuera del contenido
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) {
    cerrarModal();
  }
});

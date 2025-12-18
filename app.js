// script.js

function showModal(message) {
  const modal = document.getElementById('modal');
  const modalText = document.getElementById('modal-text');
  const modalLoader = document.getElementById('modal-loader');
  const okButton = document.getElementById('modal-ok');

  modalText.textContent = 'Procesando...';
  modal.classList.remove('hidden');

  // Reinicia barra de carga
  modalLoader.style.animation = 'none';
  void modalLoader.offsetWidth; // Fuerza reinicio
  modalLoader.style.animation = null;

  // Espera animación barra y muestra mensaje final
  setTimeout(() => {
    modalText.textContent = message;
    okButton.style.display = 'inline-block';
  }, 1200);
}

// Cierra modal solo desde botón OK
document.getElementById('modal-ok').addEventListener('click', () => {
  document.getElementById('modal').classList.add('hidden');
  document.getElementById('modal-ok').style.display = 'none';
});

// Desactiva ESC y clic fuera del modal
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') e.preventDefault();
});
window.addEventListener('click', (e) => {
  const modal = document.getElementById('modal');
  if (e.target === modal) e.stopPropagation();
});

// Eventos botones
document.getElementById('acceptBtn').addEventListener('click', () => {
  showModal('Solicitud aceptada correctamente.');
});
document.getElementById('rejectBtn').addEventListener('click', () => {
  showModal('Solicitud rechazada.');
});

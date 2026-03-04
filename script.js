document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope');
    const tapHint = document.getElementById('tapHint');
    const musica = document.getElementById('miMusica'); // Referencia al audio

    envelope.addEventListener('click', () => {
        envelope.classList.toggle('open');
        
        if (envelope.classList.contains('open')) {
            tapHint.textContent = 'TOCA PARA CERRAR X';
            // Reproducir música al abrir
            musica.play().catch(error => {
                console.log("El navegador requiere interacción para sonar.");
            });
        } else {
            tapHint.textContent = 'TOCA PARA ABRIR O CERRAR 👆';
            // Pausar música al cerrar (opcional, si quieres que siga sonando quita la línea de abajo)
            musica.pause(); 
        }
    });
});
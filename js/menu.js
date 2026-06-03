function goToScreen(screenId) {
    // Ocultar todas las pantallas
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    // Mostrar la pantalla deseada
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

// Efectos de sonido (opcional)
function playSound(soundName) {
    // Aquí iría la lógica para reproducir sonidos
    console.log('Sonido:', soundName);
}

// Log inicial
console.log('%cGaturro RPG iniciado', 'color: #FF4500; font-size: 20px; font-weight: bold;');

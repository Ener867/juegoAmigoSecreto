document.addEventListener('DOMContentLoaded', () => {
    const wheel = document.querySelector('.wheel');
    const spinBtn = document.querySelector('.spin-btn');
    const itemInput = document.getElementById('item-input');
    const addBtn = document.getElementById('add-btn');
    const resetBtn = document.getElementById('reset-btn');
    const resultDiv = document.getElementById('result');
    
    let items = [];
    let currentRotation = 0;
    
    // Inicializar la ruleta
    updateWheel();
    
    // Añadir item
    addBtn.addEventListener('click', () => {
        if (itemInput.value.trim() !== '') {
            items.push(itemInput.value.trim());
            updateWheel();
            itemInput.value = '';
        }
    });
    
    // Reiniciar ruleta
    resetBtn.addEventListener('click', () => {
        items = [];
        updateWheel();
        resultDiv.textContent = '';
    });
    
    // Girar ruleta
    spinBtn.addEventListener('click', () => {
        if (items.length === 0) {
            resultDiv.textContent = '¡Añade nombres primero!';
            return;
        }
        
        spinBtn.style.pointerEvents = 'none';
        resultDiv.textContent = '';
        
        // Rotación aleatoria (mínimo 3 vueltas)
        const randomAngle = Math.floor(Math.random() * 360) + 1080;
        currentRotation += randomAngle;
        
        wheel.style.transform = `rotate(${currentRotation}deg)`;
        
        // Calcular el amigo secreto
        setTimeout(() => {
            const normalizedAngle = currentRotation % 360;
            const sectorAngle = 360 / items.length;
            const winnerIndex = Math.floor(((360 - normalizedAngle) % 360) / sectorAngle);
            const winner = items[winnerIndex];
            
            resultDiv.textContent = `¡El amigo secreto es: ${winner}! 🎉`;
            spinBtn.style.pointerEvents = 'auto';
            createConfetti();
        }, 5000);
    });
    
    // Actualizar la ruleta visualmente
    function updateWheel() {
        const sectorAngle = 360 / (items.length || 1);
        let gradient = '';
        
        const colors = ['#ff7676', '#f54ea2', '#17ead9', '#6078ea', '#ffb347'];
        
        for (let i = 0; i < items.length; i++) {
            const startAngle = i * sectorAngle;
            const endAngle = (i + 1) * sectorAngle;
            const color = colors[i % colors.length];
            gradient += `${color} ${startAngle}deg ${endAngle}deg, `;
        }
        
        wheel.style.background = `conic-gradient(${gradient.slice(0, -2)})`;
    }
    
    // Efecto de confeti
    function createConfetti() {
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
            confetti.style.opacity = Math.random();
            confetti.style.width = `${Math.random() * 10 + 5}px`;
            confetti.style.height = `${Math.random() * 10 + 5}px`;
            document.body.appendChild(confetti);
            
            // Animación
            const animation = confetti.animate([
                { transform: `translateY(-100vh) rotate(0deg)`, opacity: 1 },
                { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'cubic-bezier(0.1, 0.8, 0.9, 1)'
            });
            
            animation.onfinish = () => confetti.remove();
        }
    }
});
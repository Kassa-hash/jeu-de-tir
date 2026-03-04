function startGame() {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const scoreDisplay = document.getElementById("score");

    let score = 0;
    const objects = [];

    // Création des objets
    for (let i = 0; i < 10; i++) {
        objects.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: 10 + Math.random() * 20,
            speedY: 1 + Math.random() * 2
        });
    }

    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        objects.forEach(obj => {
            obj.y += obj.speedY;

            if (obj.y - obj.radius > canvas.height) {
                obj.y = -obj.radius;
                obj.x = Math.random() * canvas.width;
            }

            ctx.beginPath();
            ctx.arc(obj.x, obj.y, obj.radius, 0, Math.PI * 2);
            ctx.fillStyle = "red";
            ctx.fill();
        });

        requestAnimationFrame(update);
    }

    canvas.addEventListener("click", function (event) {

    const rect = canvas.getBoundingClientRect();

    // ⚠️ Correction d’échelle
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const mouseX = (event.clientX - rect.left) * scaleX;
    const mouseY = (event.clientY - rect.top) * scaleY;

    objects.forEach(obj => {

        const dx = mouseX - obj.x;
        const dy = mouseY - obj.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < obj.radius) {
            score++;
            scoreDisplay.textContent = score;

            obj.x = Math.random() * canvas.width;
            obj.y = -obj.radius;
        }
    });
});
    update();
}
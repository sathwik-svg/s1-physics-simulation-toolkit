function simulateProjectile() {
    const v = Number(document.getElementById("velocity").value);
    const angle = Number(document.getElementById("angle").value);
    const g = Number(document.getElementById("gravity").value);

    if (v <= 0 || g <= 0 || angle < 0 || angle > 90) {
        alert("Enter valid values.");
        return;
    }

    const rad = angle * Math.PI / 180;

    const time = (2 * v * Math.sin(rad)) / g;
    const height = Math.pow(v * Math.sin(rad), 2) / (2 * g);
    const range = Math.pow(v, 2) * Math.sin(2 * rad) / g;

    document.getElementById("time").textContent = time.toFixed(2);
    document.getElementById("height").textContent = height.toFixed(2);
    document.getElementById("range").textContent = range.toFixed(2);

    drawProjectile(v, rad, g, time, range, height);
}

function drawProjectile(v, angle, g, totalTime, range, height) {
    const canvas = document.getElementById("simulation");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padding = 45;
    const width = canvas.width - padding * 2;
    const ground = canvas.height - padding;

    ctx.beginPath();
    ctx.moveTo(padding, ground);
    ctx.lineTo(canvas.width - padding, ground);
    ctx.stroke();

    ctx.beginPath();

    for (let i = 0; i <= 100; i++) {
        const t = totalTime * i / 100;

        const x = v * Math.cos(angle) * t;
        const y = v * Math.sin(angle) * t - 0.5 * g * t * t;

        const px = padding + (x / range) * width;
        const py = ground - (y / height) * (canvas.height - padding * 2);

        if (i === 0) {
            ctx.moveTo(px, py);
        } else {
            ctx.lineTo(px, py);
        }
    }

    ctx.stroke();
}

function calculateForce() {
    const force = Number(document.getElementById("force").value);
    const mass = Number(document.getElementById("mass").value);

    if (mass <= 0) {
        alert("Mass must be greater than zero.");
        return;
    }

    document.getElementById("acceleration").textContent =
        (force / mass).toFixed(2);
}

function calculateKE() {
    const mass = Number(document.getElementById("keMass").value);
    const velocity = Number(document.getElementById("keVelocity").value);

    const ke = 0.5 * mass * velocity * velocity;

    document.getElementById("kineticEnergy").textContent =
        ke.toFixed(2);
}

function calculateFall() {
    const height = Number(document.getElementById("fallHeight").value);
    const g = 9.81;

    if (height < 0) {
        alert("Height cannot be negative.");
        return;
    }

    const time = Math.sqrt((2 * height) / g);
    const velocity = g * time;

    document.getElementById("fallTime").textContent =
        time.toFixed(2);

    document.getElementById("impactVelocity").textContent =
        velocity.toFixed(2);
}

simulateProjectile();
calculateForce();
calculateKE();
calculateFall();

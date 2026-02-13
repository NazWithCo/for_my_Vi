window.onload = () => {
    document.body.classList.remove("container");

    const wrapper = document.querySelector('.wrapper');

    // Auto open after short delay
    setTimeout(() => {
        wrapper.classList.add('open');
    }, 800);
};

function goToFinal(event) {
    createSparkle(event);

    setTimeout(() => {
        window.location.href = "final.html";
    }, 800);
}

function createSparkle(event) {
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");

        sparkle.style.left = event.clientX + "px";
        sparkle.style.top = event.clientY + "px";

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 800);
    }
}

function startDemo() {
    const demoOutput = document.getElementById('demo-output');
    demoOutput.textContent = 'Demo started! Explore our features and pricing.';
    demoOutput.style.marginTop = '20px';
    demoOutput.style.padding = '20px';
    demoOutput.style.backgroundColor = '#667eea';
    demoOutput.style.color = 'white';
    demoOutput.style.borderRadius = '5px';
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
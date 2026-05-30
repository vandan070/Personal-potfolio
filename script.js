document.addEventListener('DOMContentLoaded', () => {
    // Custom Glowing Cursor Effect
    const cursorGlow = document.createElement('div');
    cursorGlow.classList.add('cursor-glow');
    document.body.appendChild(cursorGlow);

    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    // Initialize tsParticles with Antigravity Homepage style
    tsParticles.load("tsparticles", {
        fpsLimit: 60,
        interactivity: {
            events: {
                onClick: { enable: true, mode: "repulse" }, // Changed from "push" to "repulse" so no new particles are created
                onHover: { enable: true, mode: "bubble" }, // "bubble" creates a mountain effect without constraining them
                resize: true,
            },
            modes: {
                repulse: { distance: 200, duration: 0.4 }, // Repulse config for clicks
                bubble: { distance: 200, size: 15, duration: 0.4 }, // Mountain peak size
            },
        },
        particles: {
            color: { 
                // Warm Sunset Palette
                value: ["#F5E8D8", "#FF6F61", "#DAA520", "#FF4500"] 
            },
            links: { 
                enable: false // Completely transparent/hidden lines
            },
            collisions: { 
                enable: false // Disabled to prevent speed buildup from overlapping physics
            },
            move: { 
                enable: true, 
                speed: 1.2, // Slightly slower, constant speed
                direction: "none", 
                outModes: { default: "out" }, // Particles will smoothly respawn instead of bouncing and gaining speed
                random: true 
            },
            number: { 
                density: { enable: true, area: 800 }, 
                value: 80, // Reduced base number for better performance
                limit: 120 // Hard cap to prevent lag
            },
            opacity: { 
                value: 0.9 // Highly visible
            },
            shape: { 
                type: "circle" // Small circles to look like the colorful dust/nodes
            },
            size: { 
                value: { min: 1, max: 5 } // Random size up to current max
            },
        },
        detectRetina: true,
    });
});

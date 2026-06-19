document.addEventListener("DOMContentLoaded", () => {
    
    const hora = new Date().getHours();
    let saludo = '';
    if (hora < 12) {
        saludo = '¡Buenos días! Explora el mundo del color y la moda.';
    } else if (hora < 18) {
        saludo = '¡Buenas tardes! Explora el mundo del color y la moda.';
    } else {
        saludo = '¡Buenas noches! Explora el mundo del color y la moda.';
    }
    const elementoSaludo = document.getElementById('saludo-dinamico');
    if (elementoSaludo) elementoSaludo.textContent = saludo;

    
    const instagramBtn = document.getElementById('instagram-btn');
    let pressTimer;
    if (instagramBtn) {
        instagramBtn.addEventListener('touchstart', (e) => {
            pressTimer = setTimeout(() => {
                e.preventDefault(); 
                const modalSara = new bootstrap.Modal(document.getElementById('modalSara'));
                modalSara.show();
            }, 600); 
        });
        instagramBtn.addEventListener('touchend', () => clearTimeout(pressTimer));
        instagramBtn.addEventListener('touchmove', () => clearTimeout(pressTimer));
    }

    
    document.querySelectorAll('.btn-custom-pink').forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0)';
        });
    });

    
    const reveal = () => {
        const reveals = document.querySelectorAll(".reveal");
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                element.classList.add("active");
            }
        });
    };
    window.addEventListener("scroll", reveal);


    window.onscroll = () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        const bar = document.getElementById("myBar");
        if(bar) bar.style.width = scrolled + "%";
    };
});
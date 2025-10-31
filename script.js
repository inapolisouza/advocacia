document.addEventListener('DOMContentLoaded', function() {
    // Menu Toggle para dispositivos móveis
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            menu.classList.toggle('active');
        });
    }
    
    // Fechar menu ao clicar em um link
    const menuLinks = document.querySelectorAll('.menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            menu.classList.remove('active');
        });
    });
    
    // Formulário de contato
    const contactForm = document.getElementById('form-contato');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulação de envio de formulário
            const formData = new FormData(contactForm);
            const formValues = {};
            
            formData.forEach((value, key) => {
                formValues[key] = value;
            });
            
            // Aqui você adicionaria o código para enviar os dados para um servidor
            console.log('Dados do formulário:', formValues);
            
            // Feedback para o usuário
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            contactForm.reset();
        });
    }
    
    // Efeito de rolagem suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Efeito de aparecimento ao rolar
    const revealElements = document.querySelectorAll('.area-card, .sobre-content, .depoimento');
    
    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('revealed');
            }
        });
    }
    
    // Adicionar classe CSS para animação
    const style = document.createElement('style');
    style.textContent = `
        .area-card, .sobre-content, .depoimento {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .area-card.revealed, .sobre-content.revealed, .depoimento.revealed {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
    
    // Verificar elementos ao carregar e ao rolar
    window.addEventListener('scroll', checkReveal);
    window.addEventListener('load', checkReveal);
    
    // Depoimentos slider
    const depoimentosSlider = document.querySelector('.depoimentos-slider');
    if (depoimentosSlider) {
        let isDown = false;
        let startX;
        let scrollLeft;
        
        depoimentosSlider.addEventListener('mousedown', (e) => {
            isDown = true;
            depoimentosSlider.classList.add('active');
            startX = e.pageX - depoimentosSlider.offsetLeft;
            scrollLeft = depoimentosSlider.scrollLeft;
        });
        
        depoimentosSlider.addEventListener('mouseleave', () => {
            isDown = false;
            depoimentosSlider.classList.remove('active');
        });
        
        depoimentosSlider.addEventListener('mouseup', () => {
            isDown = false;
            depoimentosSlider.classList.remove('active');
        });
        
        depoimentosSlider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - depoimentosSlider.offsetLeft;
            const walk = (x - startX) * 2;
            depoimentosSlider.scrollLeft = scrollLeft - walk;
        });
        
        // Auto scroll para depoimentos em dispositivos móveis
        if (window.innerWidth < 768) {
            let scrollPosition = 0;
            const depoimentos = document.querySelectorAll('.depoimento');
            const depoimentoWidth = depoimentos[0].offsetWidth + 30; // largura + gap
            
            setInterval(() => {
                scrollPosition += depoimentoWidth;
                if (scrollPosition >= depoimentosSlider.scrollWidth) {
                    scrollPosition = 0;
                }
                depoimentosSlider.scrollTo({
                    left: scrollPosition,
                    behavior: 'smooth'
                });
            }, 5000);
        }
    }
    
    // Header fixo com efeito ao rolar
    const header = document.querySelector('header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop) {
            // Rolando para baixo
            header.style.transform = 'translateY(-100%)';
        } else {
            // Rolando para cima
            header.style.transform = 'translateY(0)';
        }
        
        // Adicionar sombra ao rolar
        if (scrollTop > 50) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Adicionar transição suave ao header
    const headerStyle = document.createElement('style');
    headerStyle.textContent = `
        header {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
    `;
    document.head.appendChild(headerStyle);
});
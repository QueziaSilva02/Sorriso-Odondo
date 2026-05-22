document.addEventListener('DOMContentLoaded', () => {
    
    // 1. EVENTO DE ENVIO DOS DOIS FORMULÁRIOS (HERO E INFERIOR)
    const forms = ['heroForm', 'footerForm'];
    
    forms.forEach(formId => {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Exemplo de extração de dados limpos do figma
                alert('Obrigado! A sua solicitação de consulta foi registada. A equipa Sorriso+ entrará em contacto muito brevemente.');
                form.reset();
            });
        }
    });

    // 2. ALTERAÇÃO INTERATIVA DE LINKS DA NAVBAR COM SCROLL
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-menu a[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.nav-menu a[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });
    });
});
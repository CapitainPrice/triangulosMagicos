// Funcionalidade de pesquisa
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const sections = document.querySelectorAll('.card, .example-card');
    let found = false;
    
    sections.forEach(section => {
        const text = section.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            section.style.display = 'block';
            section.scrollIntoView({ behavior: 'smooth', block: 'center' });
            section.style.border = '3px solid #4c51bf';
            setTimeout(() => {
                section.style.border = '';
            }, 3000);
            found = true;
        }
    });
    
    if (!found && searchTerm) {
        alert('Termo não encontrado. Tente pesquisar por: triângulo, área, perímetro, equilátero, isósceles, escaleno, ângulo, fórmula');
    }
}

// Permitir pesquisa com Enter
document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Calculadora de área
function calcularArea() {
    const base = parseFloat(document.getElementById('base').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultado = document.getElementById('resultado');
    
    if (isNaN(base) || isNaN(altura) || base <= 0 || altura <= 0) {
        resultado.innerHTML = '<span style="color: #e53e3e;">❌ Por favor, insira valores válidos e positivos</span>';
        return;
    }
    
    const area = (base * altura) / 2;
    resultado.innerHTML = `
        <div style="background: white; padding: 1rem; border-radius: 8px; margin-top: 1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <strong>🎯 Resultado:</strong><br>
            <span style="font-size: 1.3rem; color: #38b2ac;">Área = ${area.toFixed(2)} unidades²</span><br>
            <small style="color: #4a5568;">Fórmula utilizada: A = (${base} × ${altura}) ÷ 2</small>
        </div>
    `;
    
    // Animação de sucesso
    resultado.style.transform = 'scale(0.8)';
    setTimeout(() => {
        resultado.style.transform = 'scale(1)';
    }, 100);
}

// Formulário de feedback
function enviarFeedback(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;
    
    // Validação básica
    if (!nome || !email || !mensagem) {
        alert('❌ Por favor, preencha todos os campos!');
        return;
    }
    
    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('❌ Por favor, insira um email válido!');
        return;
    }
    
    // Simulação de envio
    const button = event.target.querySelector('.form-submit');
    const originalText = button.textContent;
    
    button.textContent = 'Enviando...';
    button.disabled = true;
    
    setTimeout(() => {
        alert(`✅ Obrigado, ${nome}! Seu feedback foi enviado com sucesso!\n\nResumo:\n📧 Email: ${email}\n💬 Mensagem: ${mensagem.substring(0, 50)}...`);
        
        // Limpar formulário
        document.getElementById('nome').value = '';
        document.getElementById('email').value = '';
        document.getElementById('mensagem').value = '';
        
        button.textContent = originalText;
        button.disabled = false;
    }, 2000);
}

// Animações ao scroll
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.card, .example-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Inicializar animações
document.addEventListener('DOMContentLoaded', function() {
    // Configurar elementos para animação
    const elements = document.querySelectorAll('.card, .example-card');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Executar animações iniciais
    setTimeout(handleScrollAnimations, 100);
});

// Event listeners
window.addEventListener('scroll', handleScrollAnimations);

// Funcionalidade de destacar seções ao clicar nos links
function highlightSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        section.style.background = 'rgba(76, 81, 191, 0.1)';
        setTimeout(() => {
            section.style.background = '';
        }, 2000);
    }
}

// Adicionar tooltips informativos
function addTooltips() {
    const formulas = document.querySelectorAll('.formula-main');
    
    formulas.forEach(formula => {
        formula.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.innerHTML = 'Clique para copiar a fórmula';
            tooltip.style.cssText = `
                position: absolute;
                background: #2d3748;
                color: white;
                padding: 0.5rem;
                border-radius: 4px;
                font-size: 0.8rem;
                z-index: 1000;
                pointer-events: none;
                transform: translateY(-100%);
                margin-top: -0.5rem;
            `;
            this.appendChild(tooltip);
        });
        
        formula.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
        
        formula.addEventListener('click', function() {
            navigator.clipboard.writeText(this.textContent).then(() => {
                const feedback = document.createElement('div');
                feedback.textContent = '✅ Fórmula copiada!';
                feedback.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #48bb78;
                    color: white;
                    padding: 1rem;
                    border-radius: 8px;
                    z-index: 1001;
                    animation: slideIn 0.3s ease;
                `;
                document.body.appendChild(feedback);
                
                setTimeout(() => {
                    feedback.remove();
                }, 3000);
            });
        });
    });
}

// Adicionar funcionalidade de tema escuro/claro
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('darkTheme', isDark);
}

// Carregar tema salvo
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('darkTheme');
    if (savedTheme === 'true') {
        document.body.classList.add('dark-theme');
    }
    
    addTooltips();
});

// Adicionar CSS para animações
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
    
    .dark-theme {
        filter: invert(1) hue-rotate(180deg);
    }
    
    .dark-theme img,
    .dark-theme .triangle,
    .dark-theme .triangle-visual,
    .dark-theme .angle-visual {
        filter: invert(1) hue-rotate(180deg);
    }
`;
document.head.appendChild(style);

// Funcionalidade de impressão
function printPage() {
    window.print();
}

// Adicionar botão de impressão
document.addEventListener('DOMContentLoaded', function() {
    const printButton = document.createElement('button');
    printButton.innerHTML = '🖨️ Imprimir';
    printButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #4c51bf;
        color: white;
        border: none;
        padding: 1rem;
        border-radius: 50px;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: 600;
    `;
    printButton.onclick = printPage;
    document.body.appendChild(printButton);
});
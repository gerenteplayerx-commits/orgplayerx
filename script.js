// Aguarda o conteúdo da página carregar completamente
document.addEventListener('DOMContentLoaded', function() {
  
  // Seleciona todos os elementos com a classe 'btn'
  const buttons = document.querySelectorAll('.btn');
  
  // Itera sobre cada botão para adicionar a animação com um pequeno atraso
  buttons.forEach((button, index) => {
    // A cada 150ms, um novo botão aparece (0ms, 150ms, 300ms, ...)
    setTimeout(() => {
      button.classList.add('visible');
    }, index * 150);
  });
  
});
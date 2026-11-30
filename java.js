// Seleciona o botão de acessibilidade na tela
const btnAcessibilidade = document.getElementById('btn-acessibilidade');

// Verifica se o tema azul já estava salvo na memória do navegador
if (localStorage.getItem('temaAzul') === 'ativo') {
    document.body.classList.add('tema-azul');
}

// Adiciona o evento de clique para alternar entre o tema preto e o azul
btnAcessibilidade.addEventListener('click', () => {
    document.body.classList.toggle('tema-azul');
    
    // Salva a preferência do usuário para manter a cor ao mudar de página
    if (document.body.classList.contains('tema-azul')) {
        localStorage.setItem('temaAzul', 'ativo');
    } else {
        localStorage.removeItem('temaAzul');
    }
});

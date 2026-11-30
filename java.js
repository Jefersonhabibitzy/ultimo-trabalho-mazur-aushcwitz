const btnAcessibilidade = document.getElementById('btn-acessibilidade');

if (localStorage.getItem('temaAzul') === 'ativo') {
    document.body.classList.add('tema-azul');
}

btnAcessibilidade.addEventListener('click', () => {
    document.body.classList.toggle('tema-azul');
    
    if (document.body.classList.contains('tema-azul')) {
        localStorage.setItem('temaAzul', 'ativo');
    } else {
        localStorage.removeItem('temaAzul');
    }
});

//filtro de tipo - atividade
const atividadesTipo = document.getElementById('filtrarTipoAtividade');
const cards = document.querySelectorAll('.todos');
const atividadesBuscar = document.getElementById('buscarAtividade');
const estudanteTipo = document.getElementById('filtrarTipoEstudante');
const estudanteBuscar = document.getElementById('buscarEstudante');
const IFnenhumRetorno = document.getElementById('nenhumRetorno');

function filtrarTipo(){
    const pesquisa = atividadesBuscar.value.toLowerCase().trim();
    let retornos = 0;

    cards.forEach(card => {
        const titulo = card.querySelector('.card-title').textContent.toLowerCase();
        const tipoCorresponde = atividadesTipo.value === 'todos' || card.classList.contains(atividadesTipo.value);
        const textoCorresponde = titulo.includes(pesquisa);

        if(tipoCorresponde && textoCorresponde){
            card.classList.remove('d-none');
            retornos++;
        }else{card.classList.add('d-none');}
    });

    if(retornos == 0){
        IFnenhumRetorno.textContent = pesquisa ? `Nenhum resultado encontrado para ${pesquisa}` : 'Nenhum resultado encontrado.';
    }else{IFnenhumRetorno.textContent = ''}
}
//filtro de título - atividade
function buscarAtividade(){
    filtrarTipo();
}

// filtro de categoria - estudante
function filtrarTipoEst(){
    const pesquisa = estudanteBuscar.value.toLowerCase().trim();
    let retornos = 0;

    cards.forEach(card => {
        const nome = card.querySelector('.card-title').textContent.toLowerCase();
        const tipoCorresponde = estudanteTipo.value === 'todos' || card.classList.contains(estudanteTipo.value);
        const textoCorresponde = nome.includes(pesquisa);

        if(tipoCorresponde && textoCorresponde){
            card.classList.remove('d-none');
            retornos++;
        }else{card.classList.add('d-none');}
    });

    if(retornos == 0){
        IFnenhumRetorno.textContent = pesquisa ? `Nenhum resultado encontrado para ${pesquisa}` : 'Nenhum resultado encontrado.';
    }else{IFnenhumRetorno.textContent = ''}
}
//filtro de busca - estudante
function buscarEstudante(){
    filtrarTipoEst();
}
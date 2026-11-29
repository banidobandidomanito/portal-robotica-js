//filtro de tipo - atividade
const atividadesTipo = document.getElementById('filtrarTipoAtividade');
const cards = document.querySelectorAll('.todos');
// 
function filtrarTipo(){
            cards.forEach(card => {
                if(atividadesTipo.value === 'todos' || card.classList.contains(atividadesTipo.value))
                    card.classList.remove('d-none');
                else{card.classList.add('d-none')};
            })
            atividadesBuscar.textContent = ''
            atividadesBuscar.value = ''
            IFnenhumRetorno.textContent = '';

        }
//filtro de título - atividade
const atividadesBuscar = document.getElementById('buscarAtividade');
function buscarAtividade(){
    const titulos = document.querySelectorAll('.card-title');
    atividadesBuscar.addEventListener('input', () =>{
        let pesquisa = atividadesBuscar.value.toLowerCase().trim();
        let retornos = 0;
        let IFnenhumRetorno = document.getElementById('nenhumRetorno');
    
        titulos.forEach(titulo =>{
            let card = titulo.closest('.todos');
            let pesquisado = titulo.textContent.toLowerCase().includes(pesquisa);
            atividadesTipo.value = 'todos';
    
            if(pesquisado){
                
                console.log(`input: ${pesquisa} | contido em: ${titulo.textContent}`);
                card.classList.remove('d-none');
                retornos ++;
            }else{card.classList.add('d-none');}
        })
        if(retornos == 0){
            IFnenhumRetorno.textContent = `Nenhum resultado encontrado para ${pesquisa}`;
        }else{IFnenhumRetorno.textContent = ''}
    })
}

// filtro de categoria - estudante
const estudanteTipo = document.getElementById('filtrarTipoEstudante');
const estudanteBuscar = document.getElementById('buscarEstudante');

 function filtrarTipoEst(){
    cards.forEach(card => {
        if(estudanteTipo.value === 'todos' || card.classList.contains(estudanteTipo.value))
            card.classList.remove('d-none');
        else{card.classList.add('d-none')};
    })
    estudanteBuscar.textContent = ''
    estudanteBuscar.value = ''
    IFnenhumRetorno.textContent = '';
}
//filtro de busca - estudante
const IFnenhumRetorno = document.getElementById('nenhumRetorno');
function buscarEstudante(){
    const nomes = document.querySelectorAll('.card-title');
    
    estudanteBuscar.addEventListener('input', () =>{
        let pesquisa = estudanteBuscar.value.toLowerCase().trim();
        let retornos = 0;
    
        nomes.forEach(nome =>{
            let card = nome.closest('.todos');
            let pesquisado = nome.textContent.toLowerCase().includes(pesquisa);
            estudanteTipo.value = 'todos';
    
            if(pesquisado){
                
                console.log(`input: ${pesquisa} | contido em: ${nome.textContent}`);
                card.classList.remove('d-none');
                retornos ++;
            }else{card.classList.add('d-none');}
        })
        if(retornos == 0){
            IFnenhumRetorno.textContent = `Nenhum resultado encontrado para ${pesquisa}`;
        }else{IFnenhumRetorno.textContent = ''}
    })
}
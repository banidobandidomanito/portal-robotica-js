const est_formulario = document.getElementById("est-form");

const est_nome = document.getElementById("est-nome");
const est_email = document.getElementById("est-email");
const est_ra = document.getElementById('est-ra');
const est_minibio = document.getElementById("est-bio");
const est_foto = document.getElementById("est-foto");

const est_nome_erro = document.getElementById("est-nome-erro");
const est_email_erro = document.getElementById("est-email-erro");
const est_ra_erro = document.getElementById('est-ra-erro');
const est_minibio_erro = document.getElementById("est-bio-erro");
const est_foto_erro = document.getElementById("est-foto-erro");

const email_format = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const formatos_foto = ["image/jpeg", "image/png", "image/webp"];
const tamanho_maximo_foto = 5 * 1024;
const est_foto_prev = document.getElementById("est-foto-prev");
const est_remover_foto = document.getElementById("removerFotoEstudante");

est_formulario.addEventListener("submit",function(event){

    event.preventDefault();

    let formulario_valido = true;

    if (est_nome.value.trim() == ""){
        est_nome_erro.textContent = "Digite seu nome!";
        est_nome.classList.add("is-invalid")
        formulario_valido = false;
    };

    if (!email_format.test(est_email.value.trim()) && est_email.value != ''){
        est_email_erro.textContent = "Digite um email valido!";
        est_email.classList.add("is-invalid")
        formulario_valido = false;
    };
    if(est_ra.value == '' ){
        est_ra.classList.add('is-invalid');
        est_ra_erro.textContent = 'O Registro Acadêmico é importante para comprovar vínculo ao Instituto Federal!';
        formulario_valido = false;
    }
    else if(!/^\d+$/.test(est_ra.value) || est_ra.value > 99999){
        est_ra.classList.add('is-invalid');
        est_ra_erro.textContent = 'O RA inserido é inválido!';
        formulario_valido = false;
    }
    if (est_minibio.value.trim().length < 10 || est_minibio.value.trim().length > 200){
        est_minibio_erro.textContent = "A minibio deve ter entre 10 e 200 caracteres!";
        est_minibio.classList.add("is-invalid")
        formulario_valido = false;
    };

    if (!est_foto.files[0]) {
        est_foto_erro.textContent = "Escolha uma foto!";
        est_foto_erro.classList.add('text-center')
        est_foto.classList.add("is-invalid");
        formulario_valido = false;
    }else if (!formatos_foto.includes(est_foto.files[0].type)) {
        est_foto_erro.textContent = "Escolha um arquivo JPEG, PNG ou WEBP!";
        est_foto.classList.add("is-invalid");
        formulario_valido = false;
    }else if (est_foto.files[0].size > tamanho_maximo_foto) {
        est_foto_erro.textContent = "A foto deve ter no máximo 512 KB para ser enviada!";
        est_foto.classList.add("is-invalid");
        formulario_valido = false;
    }else{
        est_foto_erro.textContent = "";
        est_foto.classList.remove("is-invalid");
    }

    if(formulario_valido){
        est_formulario.submit();
    };

});

est_formulario.addEventListener("input",function(){

    if (est_nome.value.trim() !== ""){
      est_nome_erro.textContent = "";
      est_nome.classList.remove("is-invalid")
    };

    if (email_format.test(est_email.value.trim()) || est_email.value == ''){
        est_email_erro.textContent = "";
        est_email.classList.remove("is-invalid")
    };
    if(est_ra.value < 99999 || est_ra.value > 0 && est_ra.value !== '')
        est_ra.classList.remove('is-invalid');
        est_ra_erro.textContent = '';
    if (est_minibio.value.trim().length >= 10 && est_minibio.value.trim().length <= 200){
        est_minibio_erro.textContent = "";
        est_minibio.classList.remove("is-invalid")
    };

});

const borda = est_foto.closest('.shadow');
est_foto.addEventListener("change",function(){
    const foto = est_foto.files[0];
    if (!formatos_foto.includes(foto.type)) {
        est_foto_erro.textContent = "Escolha um arquivo JPEG, PNG ou WEBP!";
        est_foto.classList.add("is-invalid");
        est_foto_prev.src = "../media/no-photo.png";
    }else if (foto.size > tamanho_maximo_foto) {
        est_foto_erro.textContent = "A foto deve ter no máximo 512 KB para ser enviada!";
        est_foto_erro.classList.add('text-center')
        borda.classList.add('border-danger');
        est_foto.classList.add("is-invalid",);
        est_foto_prev.src = "../media/no-photo.png";
    }else{
        est_foto_prev.src = URL.createObjectURL(foto);
        est_foto_erro.textContent = "";
        est_foto.classList.remove("is-invalid");
        borda.classList.remove('border-danger');
    }
});

est_remover_foto.addEventListener("click",function(){
    if (est_foto_prev.src.startsWith("blob:")) URL.revokeObjectURL(est_foto_prev.src);
    est_foto_prev.src = "../media/no-photo.png";
    est_foto.value= "";
    est_foto_erro.textContent = "";
    borda.classList.remove('border-danger');
    est_foto.classList.remove("is-invalid");
});
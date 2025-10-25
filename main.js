// main.js - validação básica, máscaras e pequenos comportamentos
document.addEventListener('DOMContentLoaded', function(){
  // Footer year
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();

  const form = document.getElementById('volunteerForm');
  if(!form) return;

  const cpfInput = document.getElementById('cpf');
  const phoneInput = document.getElementById('phone');
  const cepInput = document.getElementById('cep');
  const formMessage = document.getElementById('formMessage');

  // Simple input mask helpers
  function maskCpf(v){
    return v.replace(/\D/g,'').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2');
  }
  function maskPhone(v){
    v = v.replace(/\D/g,'');
    if(v.length <= 10) return v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3').replace(/-$/,'');
    return v.replace(/(\d{2})(\d{5})(\d{0,4})/,'($1) $2-$3');
  }
  function maskCep(v){
    return v.replace(/\D/g,'').replace(/(\d{5})(\d{0,3})/,'$1-$2').replace(/-$/,'');
  }

  cpfInput && cpfInput.addEventListener('input', e=>{ e.target.value = maskCpf(e.target.value); });
  phoneInput && phoneInput.addEventListener('input', e=>{ e.target.value = maskPhone(e.target.value); });
  cepInput && cepInput.addEventListener('input', e=>{ e.target.value = maskCep(e.target.value); });

  // Native constraint validation + custom checks
  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    formMessage.textContent = '';
    if(!form.checkValidity()){
      // Let browser show native errors, but also provide friendly message for screen readers
      formMessage.textContent = 'Por favor, corrija os campos em destaque antes de enviar.';
      form.querySelectorAll(':invalid').forEach(el=> el.setAttribute('aria-invalid','true'));
      form.querySelector(':invalid').focus();
      return;
    }
    // Additional CPF simple validation (length)
    const rawCpf = cpfInput.value.replace(/\D/g,'');
    if(rawCpf.length !== 11){
      formMessage.textContent = 'CPF inválido. Informe 11 dígitos.';
      cpfInput.focus();
      return;
    }

    // Simulate successful submission (no back-end available)
    formMessage.textContent = 'Cadastro enviado com sucesso! (Simulação)';
    form.reset();
  });
});

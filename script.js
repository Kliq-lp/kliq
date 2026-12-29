const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

/* ---------- modelos ao vivo ---------- */
const MODELS=[
 {name:'Studio Bella Pele',niche:'Clínica estética',cat:'saude',url:'https://kliq-lp.github.io/estetica/',g:'linear-gradient(140deg,#E8A2B4,#B3546E)',tag:'Antes/depois interativo'},
 {name:'Almeida Advocacia',niche:'Advocacia',cat:'juridico',url:'https://kliq-lp.github.io/advogado/',g:'linear-gradient(140deg,#2C3E5D,#141F33)',tag:'Triagem inteligente'},
 {name:'Rafael Almeida',niche:'Fotografia',cat:'criativo',url:'https://kliq-lp.github.io/fotografo/',g:'linear-gradient(140deg,#8A6A2F,#3A2C10)',tag:'Câmera 3D interativa'},
 {name:'Patas & Cia',niche:'Pet shop',cat:'servicos',url:'https://kliq-lp.github.io/petshop/',g:'linear-gradient(140deg,#2E7FD9,#17457E)',tag:'Montador de pacote'},
 {name:'Navalha de Ouro',niche:'Barbearia',cat:'servicos',url:'https://kliq-lp.github.io/barbearia/',g:'linear-gradient(140deg,#4A3520,#1E1409)',tag:'Agendamento em 30s'},
 {name:'Sorriso Vivo',niche:'Odontologia',cat:'saude',url:'https://kliq-lp.github.io/dentista/',g:'linear-gradient(140deg,#2BB3A3,#0F6B5E)',tag:'Agendamento direto'},
 {name:'Dra. Marina Costa',niche:'Psicologia',cat:'saude',url:'https://kliq-lp.github.io/psicologo/',g:'linear-gradient(140deg,#9DBE9C,#4E7A52)',tag:'Respiração guiada'},
 {name:'Ateliê Prisma',niche:'Arquitetura',cat:'criativo',url:'https://kliq-lp.github.io/arquiteto/',g:'linear-gradient(140deg,#C97B4A,#6E3B1A)',tag:'Estimador de projeto'},
 {name:'Forja Fitness',niche:'Personal trainer',cat:'saude',url:'https://kliq-lp.github.io/personal-trainer/',g:'linear-gradient(140deg,#E2483D,#7E1B14)',tag:'Calculadora de IMC'},
 {name:'Aster Grove Café',niche:'Cafeteria',cat:'criativo',url:'https://kliq-lp.github.io/aster-grove-cafe/',g:'linear-gradient(140deg,#6A6F4B,#33381F)',tag:'Xícara 3D girando'},
 {name:'Michelle Rodrigues',niche:'Estética facial · cliente',cat:'saude',url:'https://kliq-lp.github.io/michelle-rodrigues/',g:'linear-gradient(140deg,#2C6B52,#123527)',tag:'Protótipo personalizado'},
 {name:'Nanci Valentim',niche:'Direito de família · cliente',cat:'juridico',url:'https://kliq-lp.github.io/nanci-advogada/',g:'linear-gradient(140deg,#A8B8D8,#5A6FA3)',tag:'Formulário inteligente'},
];
$('#modelGrid').innerHTML=MODELS.map(m=>`
 <a class="card" data-cat="${m.cat}" href="${m.url}" target="_blank" rel="noopener">
   <div class="thumb" style="background:${m.g}"><span class="browser"><i></i><i></i><i></i></span>
     <small>${m.niche.toUpperCase()}</small><h3>${m.name}</h3></div>
   <div class="card-body"><b>${m.tag}</b><span>Abrir ao vivo ↗</span></div>
 </a>`).join('');
$$('.chip').forEach(c=>c.onclick=()=>{
  $$('.chip').forEach(x=>x.classList.toggle('active',x===c));
  const f=c.dataset.filter;
  $$('#modelGrid .card').forEach(card=>card.classList.toggle('hide',f!=='todos'&&card.dataset.cat!==f));
});

/* ---------- reveal + contadores ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
$$('[data-count]').forEach(el=>{
  const target=+el.dataset.count;let n=0;
  const t=setInterval(()=>{n+=Math.ceil(target/28);if(n>=target){n=target;clearInterval(t)}el.textContent=n+'+'},45);
});

/* ---------- montador ---------- */
const NICHES=[
 {id:'estetica',ico:'✨',label:'Clínica estética',headline:'Beleza e cuidado em cada detalhe.',cards:['Limpeza de pele','Harmonização','Massagem']},
 {id:'advogado',ico:'⚖️',label:'Advocacia',headline:'Estratégia e acolhimento para o seu caso.',cards:['Divórcio','Guarda','Inventário']},
 {id:'fotografo',ico:'📸',label:'Fotografia',headline:'O seu dia passa. A memória fica.',cards:['Casamentos','Ensaios','Eventos']},
 {id:'petshop',ico:'🐶',label:'Pet shop',headline:'Seu pet cuidado como família.',cards:['Banho & tosa','Spa pet','Creche']},
 {id:'barbearia',ico:'💈',label:'Barbearia',headline:'Estilo afiado, agenda fácil.',cards:['Corte','Barba','Combo']},
 {id:'dentista',ico:'🦷',label:'Odontologia',headline:'Um sorriso novo começa aqui.',cards:['Implantes','Clareamento','Aparelho']},
 {id:'psicologo',ico:'🌿',label:'Psicologia',headline:'Um espaço seguro para respirar.',cards:['Terapia','Ansiedade','Casais']},
 {id:'arquiteto',ico:'🏛️',label:'Arquitetura',headline:'Projetos que viram lar.',cards:['Residencial','Interiores','Reformas']},
 {id:'personal',ico:'💪',label:'Personal trainer',headline:'Força, saúde e constância.',cards:['Treino','Avaliação','Online']},
 {id:'restaurante',ico:'🍽️',label:'Restaurante / café',headline:'Sabor que faz voltar.',cards:['Cardápio','Reservas','Delivery']},
 {id:'loja',ico:'🛍️',label:'Loja / comércio',headline:'Produtos que você vai amar.',cards:['Novidades','Ofertas','Entrega']},
 {id:'outro',ico:'🚀',label:'Outro ramo',headline:'Seu negócio, do seu jeito.',cards:['Serviços','Sobre','Contato']},
];
const PALETTES=[
 {id:'kliq',label:'Kliq quente',bg:'#FFF6EC',main:'#B34A14',accent:'#F26B2A',text:'#2B1A12'},
 {id:'verde',label:'Verde elegante',bg:'#F7FAF4',main:'#1E4D3B',accent:'#4E8A6E',text:'#17352A'},
 {id:'rose',label:'Rosé delicado',bg:'#FFF5F4',main:'#B3546E',accent:'#E8A2B4',text:'#43222D'},
 {id:'azul',label:'Azul confiança',bg:'#F2F7FC',main:'#17457E',accent:'#2E7FD9',text:'#12283F'},
 {id:'preto',label:'Preto & dourado',bg:'#171310',main:'#C9A227',accent:'#E8B25C',text:'#FFF6EC'},
 {id:'lavanda',label:'Lavanda suave',bg:'#F6F3FC',main:'#5A4A8A',accent:'#9B8BD4',text:'#2E2750'},
];
const MOODS=['Elegante','Moderno','Acolhedor','Ousado','Minimalista','Divertido'];
const SECTIONS=[
 {id:'servicos',label:'Serviços',desc:'o que você oferece'},
 {id:'antesdepois',label:'Antes e depois',desc:'resultados reais'},
 {id:'agendamento',label:'Agendamento',desc:'horário pelo WhatsApp'},
 {id:'depoimentos',label:'Depoimentos',desc:'prova social'},
 {id:'precos',label:'Preços / pacotes',desc:'valores claros'},
 {id:'faq',label:'Perguntas frequentes',desc:'tira dúvidas'},
 {id:'mapa',label:'Mapa e endereço',desc:'como chegar'},
 {id:'galeria',label:'Galeria de fotos',desc:'seu espaço/trabalho'},
 {id:'loja',label:'Loja / catálogo',desc:'produtos à venda'},
 {id:'formulario',label:'Formulário inteligente',desc:'triagem de clientes'},
];
const state={niche:null,palette:PALETTES[0],mood:'Elegante',sections:new Set(['servicos','agendamento','depoimentos'])};
let step=1;
const STEP_TITLES=['Seu ramo','Dados do negócio','Estilo visual','Seções do site','Conte pra gente'];

$('#nicheOptions').innerHTML=NICHES.map(n=>`<button type="button" class="opt" data-niche="${n.id}"><span class="ico">${n.ico}</span>${n.label}</button>`).join('');
$('#paletteOptions').innerHTML=PALETTES.map(p=>`<button type="button" class="palette${p.id==='kliq'?' selected':''}" data-palette="${p.id}"><span class="swatches"><i style="background:${p.main}"></i><i style="background:${p.accent}"></i><i style="background:${p.bg}"></i></span>${p.label}</button>`).join('');
$('#moodOptions').innerHTML=MOODS.map(m=>`<button type="button" class="opt${m==='Elegante'?' selected':''}" data-mood="${m}">${m}</button>`).join('');
$('#sectionOptions').innerHTML=SECTIONS.map(s=>`<label class="check"><input type="checkbox" value="${s.id}" ${state.sections.has(s.id)?'checked':''}><span>${s.label}<small>${s.desc}</small></span></label>`).join('');

function niche(){return NICHES.find(n=>n.id===state.niche)}
function updatePreview(){
  const n=niche(), name=$('#fName').value.trim(), city=$('#fCity').value.trim();
  $('#miniName').textContent=name||'Seu Negócio';
  $('#miniNiche').textContent=(n?n.label:'Seu ramo').toUpperCase();
  $('#miniHeadline').textContent=n?n.headline:'Seu negócio, do seu jeito.';
  $('#miniSub').textContent=`Atendimento personalizado${city?' em '+city.split('–')[0].split('-')[0].trim():''}. Agende pelo WhatsApp em menos de 1 minuto.`;
  $('#miniCards').innerHTML=(n?n.cards:['Serviços','Sobre','Contato']).map(c=>`<div>${c}</div>`).join('');
  $('#miniSections').innerHTML=SECTIONS.filter(s=>state.sections.has(s.id)).map(s=>`<span>${s.label}</span>`).join('');
  const p=state.palette, mini=$('#miniSite');
  mini.style.setProperty('--p-bg',p.bg);mini.style.setProperty('--p-main',p.main);
  mini.style.setProperty('--p-accent',p.accent);mini.style.setProperty('--p-text',p.text);
}
$$('#nicheOptions .opt').forEach(b=>b.onclick=()=>{
  state.niche=b.dataset.niche;
  $$('#nicheOptions .opt').forEach(x=>x.classList.toggle('selected',x===b));
  $('#builderError').textContent='';updatePreview();
});
$$('#paletteOptions .palette').forEach(b=>b.onclick=()=>{
  state.palette=PALETTES.find(p=>p.id===b.dataset.palette);
  $$('#paletteOptions .palette').forEach(x=>x.classList.toggle('selected',x===b));
  updatePreview();
});
$$('#moodOptions .opt').forEach(b=>b.onclick=()=>{
  state.mood=b.dataset.mood;
  $$('#moodOptions .opt').forEach(x=>x.classList.toggle('selected',x===b));
});
$$('#sectionOptions input').forEach(c=>c.onchange=()=>{
  c.checked?state.sections.add(c.value):state.sections.delete(c.value);updatePreview();
});
['fName','fCity'].forEach(id=>$('#'+id).addEventListener('input',updatePreview));

function showStep(s){
  step=Math.min(5,Math.max(1,s));
  $$('.bstep').forEach(el=>el.classList.toggle('active',+el.dataset.step===step));
  $('#progressBar').style.width=(step/5*100)+'%';
  $('#stepLabel').textContent=`Passo ${step} de 5 · ${STEP_TITLES[step-1]}`;
  $('#btnBack').style.visibility=step===1?'hidden':'visible';
  $('#btnNext').hidden=step===5;
  $('#sendRow').hidden=step!==5;
  $('#builderError').textContent='';
  if(step===5)renderSummary();
}
function validate(){
  if(step===1&&!state.niche)return 'Escolha o seu ramo pra continuar 🙂';
  if(step===2){
    if(!$('#fName').value.trim())return 'Conta pra gente o nome do negócio.';
    if(!$('#fCity').value.trim())return 'Qual é a cidade do negócio?';
    if($('#fWhats').value.replace(/\D/g,'').length<10)return 'Confira o WhatsApp com DDD — é ele que vai nos botões do site.';
  }
  if(step===4&&state.sections.size===0)return 'Escolha pelo menos uma seção pro seu site.';
  return '';
}
$('#btnNext').onclick=()=>{
  const err=validate();
  if(err){$('#builderError').textContent=err;return}
  showStep(step+1);
};
$('#btnBack').onclick=()=>showStep(step-1);

function buildMessage(){
  const n=niche();
  const secs=SECTIONS.filter(s=>state.sections.has(s.id)).map(s=>s.label).join(', ');
  const extra=$('#fExtra').value.trim();
  return [
   'Olá, Carlos! Montei meu site no site da Kliq 🚀','',
   `👤 Nome: ${$('#fSender').value.trim()}`,
   `🏢 Negócio: ${$('#fName').value.trim()}`,
   `🎯 Ramo: ${n?n.label:'—'}`,
   `📍 Cidade: ${$('#fCity').value.trim()}`,
   `📱 Meu WhatsApp: ${$('#fWhats').value.trim()}`,
   `🎨 Estilo: ${state.palette.label} · clima ${state.mood.toLowerCase()}`,
   `🧩 Seções: ${secs}`,
   extra?`\n💬 O que quero a mais:\n${extra}`:'',
   '\nPode me mandar o protótipo? Obrigado!'
  ].filter(Boolean).join('\n');
}
function renderSummary(){
  const n=niche();
  $('#summary').textContent=
   `🏢 ${$('#fName').value.trim()||'Seu negócio'} · ${n?n.label:''}\n`+
   `📍 ${$('#fCity').value.trim()} · 📱 ${$('#fWhats').value.trim()}\n`+
   `🎨 ${state.palette.label} · ${state.mood}\n`+
   `🧩 ${SECTIONS.filter(s=>state.sections.has(s.id)).map(s=>s.label).join(', ')}`;
}
$('#btnSendWhats').onclick=()=>{
  if(!$('#fSender').value.trim()){$('#builderError').textContent='Só falta o seu nome pra gente te chamar direito 🙂';return}
  window.open('https://wa.me/5519989552362?text='+encodeURIComponent(buildMessage()),'_blank');
};
$('#btnSendMail').onclick=()=>{
  if(!$('#fSender').value.trim()){$('#builderError').textContent='Só falta o seu nome pra gente te chamar direito 🙂';return}
  location.href='mailto:empresakliq@gmail.com?subject='+encodeURIComponent('Quero meu site — '+$('#fName').value.trim())+'&body='+encodeURIComponent(buildMessage());
};
updatePreview();showStep(1);

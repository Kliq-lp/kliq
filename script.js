window.__kliqVersion=17;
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
 {name:'Michelle Rodrigues',niche:'Estética facial · protótipo personalizado',cat:'saude',url:'https://kliq-lp.github.io/michelle-rodrigues/',g:'linear-gradient(140deg,#2C6B52,#123527)',tag:'Protótipo personalizado'},
 {name:'Nanci Valentim',niche:'Direito de família · protótipo personalizado',cat:'juridico',url:'https://kliq-lp.github.io/nanci-advogada/',g:'linear-gradient(140deg,#A8B8D8,#5A6FA3)',tag:'Formulário inteligente'},
];
$('#modelGrid').innerHTML=MODELS.map(m=>{
 const slug=m.url.replace('https://kliq-lp.github.io/','').replace(/\/$/,'');
 return `
 <a class="card" data-cat="${m.cat}" href="${m.url}" target="_blank" rel="noopener" aria-label="Abrir modelo ${m.name} ao vivo">
   <div class="thumb" style="background:${m.g}">
     <img src="modelo-${slug}.webp?v=17" alt="Prévia real do site ${m.name}" loading="lazy" onerror="this.remove()">
     <span class="browser"><i></i><i></i><i></i></span>
     <span class="thumb-label"><small>${m.niche.toUpperCase()}</small><h3>${m.name}</h3></span>
     <span class="thumb-hover">Passa o mouse pra rolar · clica pra abrir ↗</span>
   </div>
   <div class="card-body"><b>${m.tag}</b><span>Abrir ao vivo ↗</span></div>
 </a>`}).join('');
function applyFilter(f){
  $$('.chip').forEach(x=>x.classList.toggle('active',x.dataset.filter===f));
  $$('#modelGrid .card').forEach(card=>card.classList.toggle('hide',card.dataset.cat!==f));
}
$$('.chip').forEach(c=>c.onclick=()=>applyFilter(c.dataset.filter));
applyFilter('saude');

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
const FONTS=[
 {id:'fraunces',label:'Elegante serifada',family:"'Fraunces',serif",google:'Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;1,9..144,600',desc:'sofisticada, premium'},
 {id:'playfair',label:'Clássica chique',family:"'Playfair Display',serif",google:'Playfair+Display:wght@600;800',desc:'luxo e tradição'},
 {id:'sora',label:'Moderna forte',family:"'Sora',sans-serif",google:'Sora:wght@600;700;800',desc:'atual e confiante'},
 {id:'inter',label:'Limpa minimalista',family:"'Inter',sans-serif",google:'Inter:wght@500;700;800',desc:'simples e direta'},
 {id:'bebas',label:'Impactante',family:"'Bebas Neue',sans-serif",google:'Bebas+Neue',desc:'grande e chamativa'},
 {id:'dancing',label:'Manuscrita charmosa',family:"'Dancing Script',cursive",google:'Dancing+Script:wght@600;700',desc:'feita à mão, acolhedora'},
 {id:'poppins',label:'Redonda amigável',family:"'Poppins',sans-serif",google:'Poppins:wght@500;700;800',desc:'leve e simpática'},
];
const PHOTO_SLOTS=[
 {id:'capa',label:'🏠 Capa',file:'hero.jpg'},
 {id:'sobre',label:'🙋 Sobre',file:'sobre.jpg'},
 {id:'servicos',label:'⭐ Serviços',file:null},
 {id:'galeria',label:'🖼️ Galeria',file:null},
];
const MOODS=['Elegante','Moderno','Acolhedor','Ousado','Minimalista','Divertido'];

/* frases por clima x ramo: trocar o clima muda headline e subtitulo */
const MOOD_HEADLINES={
 estetica:{Elegante:'Beleza que nasce do cuidado.',Moderno:'Sua pele, sua melhor versão — agora.',Acolhedor:'Cuidar de você, sem pressa e sem medo.',Ousado:'Brilhe sem pedir licença.',Minimalista:'Menos filtro. Mais pele de verdade.',Divertido:'Glow up com sorriso no rosto!'},
 advogado:{Elegante:'Estratégia e serenidade para o seu caso.',Moderno:'Seu direito, resolvido sem enrolação.',Acolhedor:'Você não precisa passar por isso sozinho.',Ousado:'Defesa firme. Sem meio-termo.',Minimalista:'Clareza jurídica, direto ao ponto.',Divertido:'Problema jurídico? A gente descomplica.'},
 fotografo:{Elegante:'O seu dia passa. A memória fica.',Moderno:'Fotografia que para o feed — e o tempo.',Acolhedor:'Histórias reais, contadas com carinho.',Ousado:'Imagens que ninguém consegue ignorar.',Minimalista:'Menos pose. Mais verdade.',Divertido:'Sorrisos de verdade, cliques inesquecíveis!'},
 petshop:{Elegante:'Seu pet tratado como realeza.',Moderno:'Cuidado completo, agendamento em segundos.',Acolhedor:'Seu pet cuidado como família.',Ousado:'O spa que todo pet merece!',Minimalista:'Banho, tosa e carinho. Simples assim.',Divertido:'Rabo abanando é a nossa especialidade!'},
 barbearia:{Elegante:'Tradição e estilo em cada corte.',Moderno:'Estilo afiado, agenda fácil.',Acolhedor:'Chega mais: aqui você é de casa.',Ousado:'Visual de respeito. Sem desculpa.',Minimalista:'Corte certo, sem complicação.',Divertido:'Sai daqui pronto pra foto!'},
 dentista:{Elegante:'Um sorriso novo começa aqui.',Moderno:'Tecnologia e resultado no seu sorriso.',Acolhedor:'Cuidamos do seu sorriso sem dor e sem medo.',Ousado:'Sorria grande. A gente garante.',Minimalista:'Saúde bucal, simples e clara.',Divertido:'Sorriso novo, selfie liberada!'},
 psicologo:{Elegante:'Um espaço seguro para respirar.',Moderno:'Terapia que cabe na sua rotina.',Acolhedor:'Você merece ser ouvido de verdade.',Ousado:'Coragem pra mudar começa aqui.',Minimalista:'Uma conversa de cada vez.',Divertido:'Leveza também se aprende!'},
 arquiteto:{Elegante:'Projetos que viram lar.',Moderno:'Design inteligente para viver melhor.',Acolhedor:'Sua casa com a sua cara, do seu jeito.',Ousado:'Espaços que impressionam de verdade.',Minimalista:'Menos é mais. Muito mais.',Divertido:'Sua casa, sua festa de todo dia!'},
 personal:{Elegante:'Força e equilíbrio, no seu ritmo.',Moderno:'Treino inteligente, resultado real.',Acolhedor:'Você consegue — e eu vou junto.',Ousado:'Sem desculpa. Só resultado!',Minimalista:'Treino direto, evolução constante.',Divertido:'Treinar pode ser a melhor parte do dia!'},
 restaurante:{Elegante:'Sabor que faz voltar.',Moderno:'Peça em segundos, saboreie sem pressa.',Acolhedor:'Comida com gosto de casa.',Ousado:'O sabor mais comentado da cidade!',Minimalista:'Ingredientes bons, prato perfeito.',Divertido:'Felicidade servida em cada prato!'},
 loja:{Elegante:'Produtos que você vai amar.',Moderno:'Compre fácil, receba rápido.',Acolhedor:'Atendimento de verdade, pra você.',Ousado:'Ofertas que você não pode perder!',Minimalista:'Só o que importa, do jeito certo.',Divertido:'Achadinhos que fazem o dia!'},
 outro:{Elegante:'Seu negócio, do seu jeito.',Moderno:'Praticidade do primeiro clique ao fim.',Acolhedor:'Atendimento humano, de verdade.',Ousado:'Feito pra se destacar!',Minimalista:'Simples, direto e bem feito.',Divertido:'Trabalho sério, clima leve!'},
};
const MOOD_SUBS={
 Elegante:'Atendimento refinado e personalizado{city}. Agende pelo WhatsApp em menos de 1 minuto.',
 Moderno:'Agendamento rápido pelo WhatsApp{city}, sem fila e sem burocracia. Comece agora.',
 Acolhedor:'Atendimento humano e sem pressa{city}. Chama no WhatsApp que a gente te acolhe.',
 Ousado:'Vagas limitadas{city} — chama no WhatsApp e garanta a sua agora.',
 Minimalista:'Sem complicação{city}: chama no WhatsApp e resolve em 1 minuto.',
 Divertido:'Chama no WhatsApp{city} e vem ser feliz com a gente!',
};
function moodCopy(){
  const n=niche(),city=$('#fCity').value.trim().split(/[–-]/)[0].trim();
  const headline=(n&&MOOD_HEADLINES[n.id]&&MOOD_HEADLINES[n.id][state.mood])||(n?n.headline:'Seu negócio, do seu jeito.');
  const sub=(MOOD_SUBS[state.mood]||MOOD_SUBS.Elegante).replace('{city}',city?' em '+city:'');
  return {headline,sub};
}

const SECTIONS=[
 {id:'servicos',label:'Serviços',desc:'o que você oferece',group:'essencial',hue:'#F26B2A',icon:'<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'},
 {id:'agendamento',label:'Agendamento',desc:'horário pelo WhatsApp',group:'essencial',hue:'#2E9E6B',icon:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M9 16l2 2 4-4"/>'},
 {id:'depoimentos',label:'Depoimentos',desc:'prova social que vende',group:'essencial',hue:'#E8A13C',icon:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>'},
 {id:'galeria',label:'Galeria de fotos',desc:'seu espaço e seu trabalho',group:'essencial',hue:'#7C6BD9',icon:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-5 3 3 3-3 5 5"/>'},
 {id:'antesdepois',label:'Antes e depois',desc:'resultados reais',group:'extra',hue:'#D96BA0',icon:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M12 4v16M12 9l-2.5 3L12 15M12 9l2.5 3L12 15"/>'},
 {id:'precos',label:'Preços / pacotes',desc:'valores claros, sem mistério',group:'extra',hue:'#2E8FB8',icon:'<path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8" cy="8" r="1.6"/>'},
 {id:'faq',label:'Perguntas frequentes',desc:'tira dúvidas antes do clique',group:'extra',hue:'#5B8C5A',icon:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5A2.6 2.6 0 1 1 12 13v1.5M12 17.5h.01"/>'},
 {id:'mapa',label:'Mapa e endereço',desc:'como chegar até você',group:'extra',hue:'#C25E3A',icon:'<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>'},
 {id:'loja',label:'Loja / catálogo',desc:'produtos à venda',group:'extra',hue:'#8A6D3B',icon:'<path d="M5 8h14l-1.2 12H6.2z"/><path d="M8.5 10V6a3.5 3.5 0 0 1 7 0v4"/>'},
 {id:'formulario',label:'Formulário inteligente',desc:'triagem de clientes',group:'extra',hue:'#4A6FA5',icon:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h4"/>'},
];
const state={niche:null,palette:{...PALETTES[0]},paletteCustom:false,font:FONTS[0],mood:'Elegante',sections:new Set(['servicos','agendamento','depoimentos','galeria']),images:{logo:null},photos:[]};
let photoSeq=0;
let step=1;
const STEP_TITLES=['Seu ramo','Cores e clima','Tipografia','Seções do site','Fotos e lugares','Conte pra gente','Seus dados','Confira e envie'];
const TOTAL_STEPS=8;

$('#nicheOptions').innerHTML=NICHES.map(n=>`<button type="button" class="opt" data-niche="${n.id}"><span class="ico">${n.ico}</span>${n.label}</button>`).join('');
$('#paletteOptions').innerHTML=PALETTES.map(p=>`<button type="button" class="palette${p.id==='kliq'?' selected':''}" data-palette="${p.id}"><span class="swatches"><i style="background:${p.main}"></i><i style="background:${p.accent}"></i><i style="background:${p.bg}"></i></span>${p.label}</button>`).join('');
function renderFonts(){
  const name=($('#fName').value.trim()||'Seu Negócio');
  $('#fontOptions').innerHTML=FONTS.map(f=>`<button type="button" class="font-opt${state.font.id===f.id?' selected':''}" data-font="${f.id}"><span class="font-sample" style="font-family:${f.family}">${name.replace(/</g,'&lt;')}</span><span class="font-meta"><b>${f.label}</b><small>${f.desc}</small></span></button>`).join('');
  $$('#fontOptions .font-opt').forEach(b=>b.onclick=()=>{
    state.font=FONTS.find(f=>f.id===b.dataset.font);
    $$('#fontOptions .font-opt').forEach(x=>x.classList.toggle('selected',x===b));
    updatePreview();
  });
}
$('#moodOptions').innerHTML=MOODS.map(m=>`<button type="button" class="opt${m==='Elegante'?' selected':''}" data-mood="${m}">${m}</button>`).join('');
function sectionCard(s){
  return `<label class="check" style="--hue:${s.hue}">
    <input type="checkbox" value="${s.id}" ${state.sections.has(s.id)?'checked':''}>
    <span class="check-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s.icon}</svg></span>
    <span class="check-txt"><b>${s.label}</b><small>${s.desc}</small></span>
    <span class="switch" aria-hidden="true"><i></i></span>
  </label>`;
}
function renderSections(){
  const group=(id,title,sub)=>`<div class="check-group"><div class="check-group-head"><b>${title}</b><small>${sub}</small><span></span></div><div class="checks-grid">${SECTIONS.filter(s=>s.group===id).map(sectionCard).join('')}</div></div>`;
  $('#sectionOptions').innerHTML=
    group('essencial','Essenciais','o que todo site que vende precisa')+
    group('extra','Extras','ligue só se fizer sentido pra você');
  $$('#sectionOptions input').forEach(c=>c.onchange=()=>{
    c.checked?state.sections.add(c.value):state.sections.delete(c.value);
    updateSectionsCount();updatePreview();applyProtoLive();
  });
  updateSectionsCount();
}
function updateSectionsCount(){
  const el=$('#sectionsCount');if(!el)return;
  el.textContent=state.sections.size+' de '+SECTIONS.length+' seções no seu site.';
}
renderSections();

function niche(){return NICHES.find(n=>n.id===state.niche)}
/* imagens de referencia geradas por IA por nicho (fallback quando o cliente nao sobe) */
/* So 10 imagens IA no total, compartilhadas por grupo de nicho.
   A galeria/cards reutilizam a mesma foto com recortes diferentes (CSS). */
const AI_BY_NICHE={estetica:'estetica',dentista:'estetica',advogado:'advogado',fotografo:'fotografo',petshop:'petshop',barbearia:'barbearia',psicologo:'psicologo',arquiteto:'arquiteto',personal:'personal',restaurante:'restaurante',loja:'loja',outro:'loja'};
function aiSrc(kind,i){const id=AI_BY_NICHE[state.niche]||'loja';return `ia-${id}-hero.webp?v=17`}
/* ---------- prototipo real de cada ramo (v13) ----------
   Ao escolher o ramo, a previa mostra AQUELE modelo que a Kliq ja fez,
   embutido na moldura (iframe do publicado, rolavel). A faixa por cima
   mostra nome/cores/fonte escolhidos; "Sua base" volta pra previa
   personalizada (mini), que e o que vai no ZIP. */
const PROTOTYPES={
  estetica:{slug:'estetica',name:'Studio Bella Pele',names:['Studio Bella Pele'],city:'São Paulo'},
  advogado:{slug:'advogado',name:'Almeida Advocacia',names:['Almeida Advocacia','Almeida'],city:'São Paulo'},
  fotografo:{slug:'fotografo',name:'Rafael Almeida Fotografia',names:['Rafael Almeida Fotografia','Rafael Almeida'],city:'Campinas'},
  petshop:{slug:'petshop',name:'Patas & Cia Pet Spa',names:['Patas & Cia Pet Spa & Clínica','Patas & Cia Pet Spa','Patas & Cia'],city:'Campinas'},
  barbearia:{slug:'barbearia',name:'Navalha de Ouro',names:['Barbearia Navalha de Ouro','Navalha de Ouro'],city:'Campinas'},
  dentista:{slug:'dentista',name:'Clínica Sorriso Vivo',names:['Clínica Sorriso Vivo','Sorriso Vivo'],city:'São Paulo'},
  psicologo:{slug:'psicologo',name:'Dra. Marina Costa',names:['Dra. Marina Costa','Marina Costa'],city:'São Paulo'},
  arquiteto:{slug:'arquiteto',name:'Ateliê Prisma',names:['Ateliê Prisma','Prisma'],city:'São Paulo'},
  personal:{slug:'personal-trainer',name:'Forja Fitness',names:['Forja Fitness'],city:'São Paulo'},
  restaurante:{slug:'aster-grove-cafe',name:'Aster Grove Café',names:['Aster Grove Café','Aster Grove'],city:'Portland'},
  loja:{slug:'modelos',name:'Modelos ao vivo da Kliq',names:['KLIQ','Kliq'],city:null},
  outro:{slug:'modelos',name:'Modelos ao vivo da Kliq',names:['KLIQ','Kliq'],city:null},
};
function protoFor(){const pr=PROTOTYPES[state.niche];if(!pr)return null;return {...pr,url:'https://kliq-lp.github.io/'+pr.slug+'/'}}
let previewView='base'; /* 'proto' = modelo real | 'base' = sua base personalizada */
let protoLoadedUrl='',protoLoadToken=0;
function updateProtoBand(){
  const pr=protoFor();if(!pr)return;
  const name=$('#fName').value.trim();
  $('#protoBandName').textContent=name||'Seu Negócio';
  $('#protoBandName').style.fontFamily=state.font.family;
  const dots=$$('#protoSwatches i');
  [state.palette.main,state.palette.accent,state.palette.bg].forEach((c,i)=>{if(dots[i])dots[i].style.background=c});
  $('#protoBand').style.setProperty('--pb-main',state.palette.main);
  $('#protoBand').style.setProperty('--pb-accent',state.palette.accent);
  $('#protoBandSub').textContent='Suas cores ('+state.palette.label+') e fonte ('+state.font.label+') entram na versão final';
  $('#protoBandTag').textContent='✨ Este é o modelo base do seu ramo · '+pr.name;
}

/* ---------- personalizacao AO VIVO dentro do modelo (v14) ----------
   O iframe e da mesma origem (kliq-lp.github.io), entao da pra injetar
   CSS remapeando as variaveis de cor/fonte de cada modelo e trocar
   nome/cidade/WhatsApp nos textos e links. Sem barra de rolagem
   visivel (a rolagem continua por toque/roda). Se a injecao falhar
   (origem diferente), cai no comportamento anterior com a faixa. */
let protoInjected=false, protoSnapshot=null, protoFrameLoadedUrl='';
function hexRgb(hex){const h=hex.replace('#','');return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function mixHex(a,b,t){const A=hexRgb(a),B=hexRgb(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function shade(hex,t){return mixHex(hex,'#000000',t)}
function tint(hex,t){return mixHex(hex,'#ffffff',t)}
function contrastOn(hex){return luminance(hex)>.55?'#241A14':'#FFF6EC'}
function rgba(hex,a){const c=hexRgb(hex);return `rgba(${c[0]},${c[1]},${c[2]},${a})`}
function protoCss(){
  const p=state.palette, dark=luminance(p.bg)<=.55;
  const surface=dark?tint(p.bg,.10):tint(p.bg,.55);
  const muted=mixHex(p.text,p.bg,.38), line=mixHex(p.text,p.bg,.82);
  const mainDark=shade(p.main,.28), accentDark=shade(p.accent,.18), accentLight=tint(p.accent,.35);
  const font=state.font.family;
  return `
  html,body,*{scrollbar-width:none!important;-ms-overflow-style:none!important}
  ::-webkit-scrollbar{width:0!important;height:0!important;display:none!important}
  :root{
    --primaria:${p.main}!important;--primaria-escura:${mainDark}!important;--acento:${p.accent}!important;
    --fundo:${p.bg}!important;--texto:${p.text}!important;--superficie:${surface}!important;
    --suave:${muted}!important;--linha:${line}!important;--sobre-primaria:${contrastOn(p.main)}!important;
    --fonte-titulo:${font}!important;
    --fundo-alt:${dark?tint(p.bg,.06):shade(p.bg,.05)}!important;--ouro:${p.accent}!important;--ouro-claro:${accentLight}!important;--serif:${font}!important;
    --azul:${p.main}!important;--azul-escuro:${mainDark}!important;--azul-claro:${tint(p.bg,.3)}!important;
    --amarelo:${p.accent}!important;--amarelo-escuro:${accentDark}!important;--tinta:${p.text}!important;--branco:${surface}!important;
    --carta:${surface}!important;--dourado:${p.accent}!important;--verde:${p.accent}!important;
    --creme:${p.bg}!important;--creme-2:${dark?tint(p.bg,.08):shade(p.bg,.06)}!important;--oliva:${p.main}!important;
    --moss:${mixHex(p.main,p.accent,.45)}!important;--espresso:${p.text}!important;--sand:${tint(p.bg,.25)}!important;
    --taupe:${muted}!important;--stone:${muted}!important;--fog:${line}!important;
  }
  body{background-color:${p.bg}!important;color:${p.text}!important}
  ${['fotografo','barbearia','personal'].includes(state.niche)?`
  .hero,.hero h1,.hero h2,.hero p,.hero .lead,.hero .logo,.hero .logo-texto,header .logo,header .logo-texto{color:#FFF6EC!important}
  .hero-veu{background:linear-gradient(90deg,${rgba(shade(p.main,.45),.90)} 0%,${rgba(shade(p.main,.35),.58)} 48%,${rgba(shade(p.main,.3),.14)} 100%),linear-gradient(0deg,${p.bg} 0%,transparent 28%)!important}
  .btn-ouro{background:${p.accent}!important;color:${contrastOn(p.accent)}!important;border-color:${p.accent}!important}`:''}
  h1,h2,h3,.logo,.brand,.marca{font-family:${font}!important}

  header,.topo,.navbar,.nav-topo{background:${p.main}!important;color:${contrastOn(p.main)}!important}
  header a,.topo a,.navbar a{color:${contrastOn(p.main)}!important}
  footer,.rodape{background:${p.main}!important;color:${contrastOn(p.main)}!important}
  footer a,footer p,footer li,footer span,footer small{color:${contrastOn(p.main)}!important}
  section{background-color:${p.bg}!important}
  section:nth-of-type(even){background-color:${surface}!important}
  .hero{background-color:${p.main}!important}
  h2,h3{color:${p.main}!important}
  .hero h1,.hero h2{color:#FFF6EC!important}
  h1 em,h2 em{color:${p.accent}!important}
  .rotulo,.eyebrow,.label,.tag{color:${p.accent}!important}
  a{color:${p.accent}}
  .btn,.botao,.cta,button[type="submit"],input[type="submit"]{background:${p.accent}!important;background-image:none!important;color:${contrastOn(p.accent)}!important;border-color:${p.accent}!important}
  .btn-linha,.btn-ghost,.btn-outline{background:transparent!important;color:${p.main}!important;border-color:${p.main}!important}
  .card,.servico,.pacote,.plano,.item,.depoimento,.faq-item{background:${surface}!important;border-color:${line}!important;color:${p.text}!important}
  input,select,textarea{background:${surface}!important;color:${p.text}!important;border-color:${line}!important}
  .preco,.valor,.numero,.destaque{color:${p.accent}!important}
  ::selection{background:${p.accent};color:${contrastOn(p.accent)}}
  `;
}
function snapshotProto(doc,pr){
  const texts=[],links=[];
  const walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);
  let node;
  while(node=walker.nextNode()){
    const t=node.nodeValue;
    if(pr.names.some(n=>t.includes(n))||(pr.city&&t.includes(pr.city))||t.includes('99999-9999'))texts.push({node,original:t});
  }
  doc.querySelectorAll('a[href]').forEach(a=>{
    const href=a.getAttribute('href')||'';
    if(/wa\.me\/|tel:/.test(href))links.push({a,original:href});
  });
  const imgs=[...doc.querySelectorAll('img')].map(img=>{
    let src=img.getAttribute('data-kliq-original')||img.getAttribute('src')||'';
    if(src.startsWith('blob:'))src='';
    if(src&&!img.getAttribute('data-kliq-original'))img.setAttribute('data-kliq-original',src);
    const base=src.split('/').pop().toLowerCase();
    let slot=null;
    if(/^(hero|capa|ambiente|story|banner)/.test(base))slot='capa';
    else if(/^(sobre|equipe|retrato)/.test(base))slot='sobre';
    else{
      const ctx=((img.closest('[id]')||{}).id||'')+' '+((img.closest('[class]')||{}).className||'');
      slot=/galeria|portfolio|trabalhos|antes|depois/i.test(ctx)?'galeria':'servicos';
    }
    return {img,src,slot};
  }).filter(x=>x.src&&!/(^|[-_/])(logo|favicon|icone|icon)([-_.]|$)/i.test(x.src));
  const videos=[...doc.querySelectorAll('video')].map(v=>({v,poster:v.getAttribute('poster')||''}));
  const bgs=[];
  doc.querySelectorAll('section,div,header,figure,a').forEach(el=>{
    try{
      const bg=doc.defaultView.getComputedStyle(el).backgroundImage||'';
      const m=bg.match(/url\(["']?([^"')]+\.(?:jpg|jpeg|png|webp))["']?\)/i);
      if(m&&!/(^|[-_/])(logo|favicon)([-_.]|$)/i.test(m[1])){
        const ctx=((el.closest('[id]')||{}).id||'')+' '+(el.className||'');
        bgs.push({el,original:el.style.backgroundImage,slot:/hero|capa|banner|topo/i.test(ctx)?'capa':'galeria'});
      }
    }catch(e){}
  });
  const h1=doc.querySelector('.hero h1,h1');
  const lead=doc.querySelector('.hero .lead,.hero .subtitulo,.hero p,.lead');
  return {url:protoLoadedUrl,doc,title:doc.title,texts,links,imgs,videos,bgs,
    h1:h1?{el:h1,html:h1.innerHTML}:null,lead:lead?{el:lead,html:lead.innerHTML}:null};
}
function applyProtoLive(){
  const frame=$('#protoFrame'),pr=protoFor();
  if(!frame||!pr)return;
  let doc;
  try{doc=frame.contentDocument}catch(e){doc=null}
  if(!doc||!doc.head||!doc.body||doc.URL==='about:blank'){protoInjected=false;return}
  /* v16: so injeta com o modelo TOTALMENTE carregado. Antes, mexer em
     cor/clima/foto durante o carregamento tirava um "retrato" incompleto
     da pagina (sem imagens/titulo) e foto/frase nunca entravam.
     As escolhas feitas antes do load entram no apply do onload. */
  if(protoFrameLoadedUrl!==protoLoadedUrl||doc.readyState!=='complete'){protoInjected=false;return}
  try{
    const imgCount=doc.querySelectorAll('img').length;
    if(!protoSnapshot||protoSnapshot.url!==protoLoadedUrl||protoSnapshot.doc!==doc
       ||protoSnapshot.imgs.length!==[...doc.querySelectorAll('img')].filter(i=>{const src=i.getAttribute('src')||'';return src&&!/(^|[-_/])(logo|favicon|icone|icon)([-_.]|$)/i.test(src)}).length
       ||(!protoSnapshot.h1&&doc.querySelector('h1')))
      protoSnapshot=snapshotProto(doc,pr);
    let style=doc.getElementById('kliq-live');
    if(!style){style=doc.createElement('style');style.id='kliq-live';doc.head.appendChild(style)}
    style.textContent=protoCss();
    let fontLink=doc.getElementById('kliq-live-font');
    if(!fontLink){fontLink=doc.createElement('link');fontLink.id='kliq-live-font';fontLink.rel='stylesheet';doc.head.appendChild(fontLink)}
    const fontHref='https://fonts.googleapis.com/css2?family='+state.font.google+'&display=swap';
    if(fontLink.href!==fontHref)fontLink.href=fontHref;
    const name=$('#fName').value.trim(),city=$('#fCity').value.trim().split(/[–-]/)[0].trim();
    const whatsDigits=$('#fWhats').value.replace(/\D/g,'');
    const whatsFmt=whatsDigits.length>=10
      ?'('+whatsDigits.slice(0,2)+') '+(whatsDigits.length>10?whatsDigits.slice(2,7)+'-'+whatsDigits.slice(7,11):whatsDigits.slice(2,6)+'-'+whatsDigits.slice(6,10))
      :'';
    for(const {node,original} of protoSnapshot.texts){
      let t=original;
      if(name)for(const n of pr.names)t=t.split(n).join(name);
      if(city&&pr.city)t=t.split(pr.city).join(city);
      if(whatsFmt)t=t.split('(11) 99999-9999').join(whatsFmt);
      if(node.nodeValue!==t)node.nodeValue=t;
    }
    if(name||city){let title=protoSnapshot.title;if(name)for(const n of pr.names)title=title.split(n).join(name);if(city&&pr.city)title=title.split(pr.city).join(city);doc.title=title}
    if(whatsDigits.length>=10){
      const wa='55'+whatsDigits.replace(/^55/,'');
      for(const {a,original} of protoSnapshot.links){
        let href=original.replace(/wa\.me\/\d+/,'wa.me/'+wa).replace(/tel:\+?\d+/,'tel:+'+wa);
        if(name&&pr.names.length)href=href.split(encodeURIComponent(pr.names[pr.names.length-1].split(' ')[0])).join(encodeURIComponent(name.split(' ')[0]));
        a.setAttribute('href',href);
      }
    }

    /* FOTOS do cliente dentro do modelo, por lugar */
    const pools={capa:photosIn('capa'),sobre:photosIn('sobre'),servicos:photosIn('servicos'),galeria:photosIn('galeria')};
    const counters={servicos:0,galeria:0};
    for(const item of protoSnapshot.imgs){
      let photo=null;
      if(item.slot==='capa'||item.slot==='sobre')photo=pools[item.slot][0]||null;
      else{
        const pool=pools[item.slot].length?pools[item.slot]:(item.slot==='servicos'?pools.galeria:pools.servicos);
        if(pool.length)photo=pool[counters[item.slot]++%pool.length];
      }
      const target=photo?photo.url:item.src;
      if(item.img.getAttribute('src')!==target){item.img.removeAttribute('srcset');item.img.src=target;}
      item.img.style.objectFit='cover';
    }
    if(pools.capa[0])for(const {v} of protoSnapshot.videos)v.poster=pools.capa[0].url;
    for(const item of (protoSnapshot.bgs||[])){
      const pool=item.slot==='capa'?pools.capa:(pools.galeria.length?pools.galeria:pools.servicos);
      item.el.style.backgroundImage=pool.length?`url("${pool[0].url}")`:item.original;
      if(pool.length){item.el.style.backgroundSize='cover';item.el.style.backgroundPosition='center';}
    }
    /* CLIMA muda as frases do modelo */
    const mc=moodCopy();
    if(protoSnapshot.h1){
      const parts=mc.headline.split('. ').filter(Boolean);
      protoSnapshot.h1.el.innerHTML=parts.length>1
        ?parts.slice(0,-1).join('. ')+'.<br><em>'+parts[parts.length-1]+'</em>'
        :mc.headline;
    }
    if(protoSnapshot.lead)protoSnapshot.lead.el.textContent=mc.sub;
    /* SECOES: desmarcada some do modelo, marcada volta (v17) */
    const SECTION_KEYS={
      servicos:['servico','servicos','tratamento','especialidade','areas','atuacao','menu','cardapio','pacote-servico'],
      antesdepois:['antes','depois','resultado','resultados'],
      agendamento:['agendamento','agendar','reserva','horario','agenda'],
      depoimentos:['depoimento','depoimentos','avaliacao','avaliacoes','testemunho'],
      precos:['preco','precos','pacote','pacotes','plano','planos','investimento','valores'],
      faq:['faq','pergunta','perguntas','duvida','duvidas'],
      mapa:['mapa','endereco','localizacao','visita','onde-estamos'],
      galeria:['galeria','portfolio','trabalho','trabalhos','fotos','projetos'],
      loja:['loja','catalogo','produto','produtos','shop'],
      formulario:['formulario','triagem','orcamento','intake','consulta-form'],
    };
    const norm=t=>(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const hiddenIds=new Set();
    doc.querySelectorAll('section,[data-section]').forEach(el=>{
      if(el.closest('.hero')||el.classList.contains('hero'))return;
      const head=el.querySelector('h1,h2,h3');
      const ctx=norm((el.id||'')+' '+(typeof el.className==='string'?el.className:'')+' '+(head?head.textContent:''));
      let match=null,best=0;
      for(const [sid,keys] of Object.entries(SECTION_KEYS)){
        for(const k of keys){ if(ctx.includes(k)&&k.length>best){match=sid;best=k.length;} }
      }
      if(!match)return;
      if(state.sections.has(match)){
        if(el.dataset.kliqHidden){el.style.display=el.dataset.kliqDisplay||'';delete el.dataset.kliqHidden;}
      }else{
        if(!el.dataset.kliqHidden){el.dataset.kliqDisplay=el.style.display||'';el.dataset.kliqHidden='1';}
        el.style.display='none';
        if(el.id)hiddenIds.add(el.id);
      }
    });
    doc.querySelectorAll('a[href^="#"]').forEach(a=>{
      const id=a.getAttribute('href').slice(1);
      if(id&&hiddenIds.has(id)){a.dataset.kliqHiddenLink='1';a.style.display='none';}
      else if(a.dataset.kliqHiddenLink){a.style.display='';delete a.dataset.kliqHiddenLink;}
    });
    protoInjected=true;
  }catch(e){protoInjected=false}
  const sub=$('#protoBandSub');
  if(sub)sub.textContent=protoInjected
    ?'Suas cores ('+state.palette.label+'), fonte, fotos, clima e dados já estão aplicados neste modelo'
    :'Suas cores ('+state.palette.label+') e fonte ('+state.font.label+') entram na versão final';
}

function setPreviewView(view){
  const pr=protoFor();
  previewView=(view==='proto'&&pr)?'proto':'base';
  const layer=$('#protoLayer'),mini=$('#miniSite');
  const stage=$('#previewStage');if(stage)stage.classList.toggle('view-proto',previewView==='proto');
  if(layer)layer.hidden=previewView!=='proto';
  if(mini)mini.style.visibility=previewView==='proto'?'hidden':'';
  const br=$('#protoBtnReal'),bb=$('#protoBtnBase');
  if(br)br.classList.toggle('active',previewView==='proto');
  if(bb)bb.classList.toggle('active',previewView==='base');
  const label=$('#previewLabel');
  if(label)label.textContent=previewView==='proto'?'✨ Modelo real do seu ramo':'👀 Sua base, do seu jeito';
  const note=$('#previewNote');
  if(note)note.textContent=previewView==='proto'
    ?'Este é o modelo que a Kliq já fez pro seu ramo — role dentro da telinha pra ver tudo. Suas cores, fonte e dados mudam nele ao vivo.'
    :'Prévia da sua base com suas cores, fonte e fotos. A versão final parte do modelo real do ramo e é ajustada com você.';
  if(previewView==='proto'){updateProtoBand();applyProtoLive();}
}
/* rede de seguranca v16: reaplica a cada 1,5s enquanto o modelo real
   esta visivel (idempotente) — garante foto/cor/clima/fonte/dados
   mesmo se algo do modelo reverter a injecao. */
setInterval(()=>{if(previewView==='proto')applyProtoLive()},1500);
function loadPrototype(){
  const pr=protoFor();if(!pr)return;
  const sw=$('#protoSwitch');if(sw)sw.hidden=false;
  const open=$('#protoOpen');if(open)open.href=pr.url;
  const frame=$('#protoFrame');
  if(frame&&protoLoadedUrl!==pr.url){
    protoLoadedUrl=pr.url;protoSnapshot=null;protoInjected=false;protoFrameLoadedUrl='';
    const token=++protoLoadToken;
    const loading=$('#protoLoading'),fallback=$('#protoFallback');
    if(loading)loading.hidden=false;
    if(fallback)fallback.hidden=true;
    frame.onload=()=>{if(token!==protoLoadToken)return;if(loading)loading.hidden=true;protoFrameLoadedUrl=pr.url;applyProtoLive();
      setTimeout(()=>{if(token===protoLoadToken)applyProtoLive()},700);
      setTimeout(()=>{if(token===protoLoadToken)applyProtoLive()},2000);};
    frame.src=pr.url;
    setTimeout(()=>{if(token!==protoLoadToken)return;
      if(loading&&!loading.hidden){loading.hidden=true;if(fallback)fallback.hidden=false;}
    },9000);
  }
  setPreviewView('proto');
}
const protoBtnReal=$('#protoBtnReal'),protoBtnBase=$('#protoBtnBase');
if(protoBtnReal)protoBtnReal.onclick=()=>setPreviewView('proto');
if(protoBtnBase)protoBtnBase.onclick=()=>setPreviewView('base');

function photosIn(slot){return state.photos.filter(p=>p.slot===slot)}
function photoFileNames(){
  // nome do arquivo de cada foto conforme o lugar escolhido
  const counters={servicos:0,galeria:0};const map=new Map();
  for(const p of state.photos){
    if(p.slot==='capa')map.set(p.id,'hero.jpg');
    else if(p.slot==='sobre')map.set(p.id,'sobre.jpg');
    else if(p.slot==='servicos')map.set(p.id,`servico${++counters.servicos}.jpg`);
    else map.set(p.id,`foto${++counters.galeria}.jpg`);
  }
  return map;
}
function effectiveImages(){
  const list=[];const names=photoFileNames();
  if(state.images.logo)list.push({name:'logo.png',origin:'cliente',slot:'logo'});
  const capa=photosIn('capa')[0];
  list.push({name:'hero.jpg',origin:capa?'cliente':'IA (referencia)',slot:'capa'});
  const sobre=photosIn('sobre')[0];
  list.push({name:'sobre.jpg',origin:sobre?'cliente':'IA (referencia)',slot:'sobre'});
  const serv=photosIn('servicos');
  if(serv.length)serv.forEach(p=>list.push({name:names.get(p.id),origin:'cliente',slot:'servicos'}));
  else list.push({name:'servico1.jpg',origin:'IA (referencia)',slot:'servicos'});
  const gal=photosIn('galeria');
  if(gal.length)gal.forEach(p=>list.push({name:names.get(p.id),origin:'cliente',slot:'galeria'}));
  else list.push({name:'foto1.jpg',origin:'IA (referencia)',slot:'galeria'});
  return list;
}
function imageOriginLine(){return effectiveImages().map(i=>`${i.name} [${i.slot}] (${i.origin})`).join(', ')}
function updatePreview(){
  const n=niche(), name=$('#fName').value.trim(), city=$('#fCity').value.trim();
  $('#miniName').textContent=name||'Seu Negócio';
  const mf=$('#miniFootName'); if(mf) mf.textContent=name||'Seu Negócio';
  const pu=$('#pvUrl'); if(pu) pu.textContent=(name?name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,''):'seunegocio')+'.com.br';
  $('#miniNiche').textContent=(n?n.label:'Seu ramo').toUpperCase();
  $('#miniHeadline').textContent=moodCopy().headline;
  $('#miniSub').textContent=moodCopy().sub;
  const servPhotos=photosIn('servicos');
  $('#miniCards').innerHTML=(n?n.cards:['Serviços','Sobre','Contato']).map((c,i)=>{
    const src=servPhotos[i]?servPhotos[i].url:(i===0&&!servPhotos.length?aiSrc('gal',1):null);
    return src?`<div><img src="${src}" alt="" loading="lazy"><span>${c}</span></div>`:`<div><span>${c}</span></div>`}).join('');
  $('#miniSections').innerHTML=SECTIONS.filter(s=>state.sections.has(s.id)).map(s=>`<span>${s.label}</span>`).join('');
  const p=state.palette, mini=$('#miniSite');
  mini.style.setProperty('--p-bg',p.bg);mini.style.setProperty('--p-main',p.main);
  mini.style.setProperty('--p-accent',p.accent);mini.style.setProperty('--p-text',p.text);mini.style.setProperty('--p-font',state.font.family);updatePreviewImages();if(previewView==='proto'){updateProtoBand();applyProtoLive();}
}
$$('#nicheOptions .opt').forEach(b=>b.onclick=()=>{
  state.niche=b.dataset.niche;
  $$('#nicheOptions .opt').forEach(x=>x.classList.toggle('selected',x===b));
  $('#builderError').textContent='';updatePreview();loadPrototype();
});
function luminance(hex){const c=hex.replace('#','');const r=parseInt(c.substr(0,2),16)/255,g=parseInt(c.substr(2,2),16)/255,b=parseInt(c.substr(4,2),16)/255;return .2126*r+.7152*g+.0722*b}
function syncColorInputs(){
  const map={cpMain:state.palette.main,cpAccent:state.palette.accent,cpBg:state.palette.bg};
  for(const [id,val] of Object.entries(map)){const el=$('#'+id);if(el)el.value=val;const hx=$('#'+id+'Hex');if(hx)hx.textContent=val.toUpperCase()}
}
$$('#paletteOptions .palette').forEach(b=>b.onclick=()=>{
  state.palette={...PALETTES.find(p=>p.id===b.dataset.palette)};state.paletteCustom=false;
  $$('#paletteOptions .palette').forEach(x=>x.classList.toggle('selected',x===b));
  syncColorInputs();updatePreview();
});
[['cpMain','main'],['cpAccent','accent'],['cpBg','bg']].forEach(([id,key])=>{
  const el=$('#'+id);if(!el)return;
  el.addEventListener('input',()=>{
    state.palette[key]=el.value;state.paletteCustom=true;
    state.palette.label='Paleta própria do cliente';
    state.palette.text=luminance(state.palette.bg)>.55?'#241A14':'#FFF6EC';
    $$('#paletteOptions .palette').forEach(x=>x.classList.remove('selected'));
    const hx=$('#'+id+'Hex');if(hx)hx.textContent=el.value.toUpperCase();
    updatePreview();
  });
});
syncColorInputs();
$$('#moodOptions .opt').forEach(b=>b.onclick=()=>{
  state.mood=b.dataset.mood;
  $$('#moodOptions .opt').forEach(x=>x.classList.toggle('selected',x===b));
  updatePreview();
});
/* onchange das secoes: ver renderSections() */
['fName','fCity','fWhats'].forEach(id=>$('#'+id).addEventListener('input',()=>{updatePreview();if(id==='fName')renderFonts()}));

function showStep(s){
  step=Math.min(TOTAL_STEPS,Math.max(1,s));
  $$('.bstep').forEach(el=>el.classList.toggle('active',+el.dataset.step===step));
  $('#progressBar').style.width=(step/TOTAL_STEPS*100)+'%';
  $('#stepLabel').textContent=`Passo ${step} de ${TOTAL_STEPS} · ${STEP_TITLES[step-1]}`;
  $('#btnBack').style.display=step===1?'none':'';
  $('#btnNext').hidden=step===TOTAL_STEPS;
  $('#sendRow').hidden=step!==TOTAL_STEPS;
  $('#builderError').textContent='';
  if(step===TOTAL_STEPS)renderSummary();
  if(step===3)renderFonts();
}
function validate(){
  if(step===1&&!state.niche)return 'Escolha o seu ramo pra continuar.';
  if(step===4&&state.sections.size===0)return 'Escolha pelo menos uma seção pro seu site.';
  if(step===7){
    if(!$('#fName').value.trim())return 'Conta pra gente o nome do negócio.';
    if(!$('#fCity').value.trim())return 'Qual é a cidade do negócio?';
    if($('#fWhats').value.replace(/\D/g,'').length<10)return 'Confira o WhatsApp com DDD — é ele que vai nos botões do site.';
    if(!$('#fSender').value.trim())return 'So falta o seu nome pra gente te chamar direito.';
  }
  return '';
}
function scrollStepIntoView(){
  const form=document.querySelector('.builder-form');
  if(form&&form.getBoundingClientRect().top<70){
    window.scrollTo({top:window.scrollY+form.getBoundingClientRect().top-96,behavior:'smooth'});
  }
}
$('#btnNext').onclick=()=>{
  const err=validate();
  if(err){$('#builderError').textContent=err;return}
  showStep(step+1);scrollStepIntoView();
};
$('#btnBack').onclick=()=>{showStep(step-1);scrollStepIntoView()};

function buildMessage(){
  const n=niche();
  const secs=SECTIONS.filter(s=>state.sections.has(s.id)).map(s=>s.label).join(', ');
  const extra=$('#fExtra').value.trim();
  const imgs=imageList();
  return [
   'Ola, Carlos! Montei a base do meu site no site da Kliq.','',
   '- Nome: '+$('#fSender').value.trim(),
   '- Negocio: '+$('#fName').value.trim(),
   '- Ramo: '+(n?n.label:'-'),
   '- Modelo base do ramo: '+(protoFor()?protoFor().name+' ('+protoFor().url+')':'-'),
   '- Cidade: '+$('#fCity').value.trim(),
   '- Meu WhatsApp: '+$('#fWhats').value.trim(),
   '- Cores: '+state.palette.label+' (principal '+state.palette.main+', destaque '+state.palette.accent+', fundo '+state.palette.bg+') / clima '+state.mood.toLowerCase(),
   '- Tipografia: '+state.font.label,
   '- Secoes: '+secs,
   '- Imagens: '+imageOriginLine(),
   '- Anexo: arquivo com a base do site e minhas imagens (HTML, CSS, JS e imagens).',
   extra?'\nO que quero a mais:\n'+extra:'',
   '\nSei que isso e a base: voce finaliza, me mostra o prototipo pra aprovar e publica. Obrigado!'
  ].filter(Boolean).join('\n');
}
function renderSummary(){
  const n=niche();
  $('#summary').textContent=
   'Negocio: '+($('#fName').value.trim()||'Seu negocio')+' - '+(n?n.label:'')+'\n'+
   'Cidade: '+$('#fCity').value.trim()+' | WhatsApp: '+$('#fWhats').value.trim()+'\n'+
   'Cores: '+state.palette.label+' '+state.palette.main+' / '+state.palette.accent+' / '+state.palette.bg+' · '+state.mood+'\n'+
   'Tipografia: '+state.font.label+'\n'+
   'Modelo base: '+(protoFor()?protoFor().name:'-')+'\n'+
   'Secoes: '+SECTIONS.filter(s=>state.sections.has(s.id)).map(s=>s.label).join(', ')+'\n'+
   'Imagens: '+imageOriginLine();
}
renderFonts();updatePreview();showStep(1);

/* ---------- upload de fotos com posicao ---------- */
const MAX_PHOTOS=10;
function imageList(){return effectiveImages().filter(i=>i.origin==='cliente').map(i=>i.name)}
function setUploadStatus(t){const el=$('#uploadStatus');if(el)el.textContent=t}
async function compressImage(file,maxSide,type,quality){
  let bmp;
  try{bmp=await createImageBitmap(file)}
  catch(e){
    bmp=await new Promise((res,rej)=>{const img=new Image();const u=URL.createObjectURL(file);
      img.onload=()=>{URL.revokeObjectURL(u);res(img)};img.onerror=rej;img.src=u});
  }
  const w0=bmp.width,h0=bmp.height,scale=Math.min(1,maxSide/Math.max(w0,h0));
  const w=Math.max(1,Math.round(w0*scale)),h=Math.max(1,Math.round(h0*scale));
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d');
  if(type==='image/jpeg'){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,w,h)}
  ctx.drawImage(bmp,0,0,w,h);
  if(bmp.close)bmp.close();
  const blob=await new Promise(r=>c.toBlob(r,type,quality));
  if(!blob)throw new Error('Não consegui processar essa imagem.');
  return blob;
}
function defaultSlot(){
  if(!photosIn('capa').length)return 'capa';
  if(!photosIn('sobre').length)return 'sobre';
  return 'galeria';
}
async function handleUpload(kind,files){
  const list=[...files].filter(f=>f.type.startsWith('image/'));
  if(!list.length){setUploadStatus('Selecione arquivos de imagem (JPG, PNG, WEBP…).');return}
  setUploadStatus('Preparando suas imagens…');
  try{
    if(kind==='logo'){
      const f=list[0];
      if(f.size>15*1024*1024)throw new Error('Imagem muito grande (máx. 15 MB).');
      const blob=await compressImage(f,600,'image/png');
      const old=state.images.logo;if(old)URL.revokeObjectURL(old.url);
      state.images.logo={blob,url:URL.createObjectURL(blob),name:'logo.png'};
    }else{
      let added=0;
      for(const f of list){
        if(state.photos.length>=MAX_PHOTOS)break;
        if(f.size>15*1024*1024)continue;
        const blob=await compressImage(f,1600,'image/jpeg',0.82);
        state.photos.push({id:++photoSeq,blob,url:URL.createObjectURL(blob),slot:defaultSlot()});
        added++;
      }
      if(!added&&state.photos.length>=MAX_PHOTOS)
        setUploadStatus(`Limite de ${MAX_PHOTOS} fotos atingido.`);
    }
    renderThumbs();updatePreview();
    const mine=imageList();
    setUploadStatus(mine.length?`${mine.length} imagem(ns) sua(s): ${mine.join(', ')}. Toque nos lugares de cada foto pra mudar onde ela vai. O que faltar entra como referencia (IA).`:'Sem foto sua? Entram imagens de referencia geradas por IA do seu ramo, pra voce trocar depois.');
    if(step===TOTAL_STEPS)renderSummary();
  }catch(err){setUploadStatus('Ops: '+(err.message||'Algo deu errado com a imagem. Tente outra.'))}
}
function assignSlot(photoId,slot){
  const p=state.photos.find(x=>x.id===photoId);if(!p)return;
  if(slot==='capa'||slot==='sobre'){
    // capa e sobre tem 1 foto: a anterior troca de lugar com esta
    const other=state.photos.find(x=>x.slot===slot&&x.id!==photoId);
    if(other)other.slot=p.slot==='capa'||p.slot==='sobre'?p.slot:'galeria';
  }
  p.slot=slot;
  renderThumbs();updatePreview();
}
function renderThumbs(){
  const logoEl=$('#thumbsLogo');
  if(logoEl)logoEl.innerHTML=state.images.logo?`<div class="thumb-item"><img src="${state.images.logo.url}" alt="logo"><button type="button" aria-label="Remover logo" data-remove-logo="1">×</button><small>logo.png</small></div>`:'';
  const list=$('#photoList');
  if(list){
    const names=photoFileNames();
    list.innerHTML=state.photos.length?state.photos.map(p=>`
      <div class="photo-item">
        <img src="${p.url}" alt="Sua foto">
        <div class="photo-item-body">
          <b>${names.get(p.id)}</b><small>Onde essa foto vai?</small>
          <div class="slot-row">${PHOTO_SLOTS.map(s=>`<button type="button" class="slot-btn${p.slot===s.id?' selected':''}" data-photo="${p.id}" data-slot="${s.id}">${s.label}</button>`).join('')}</div>
        </div>
        <button type="button" class="photo-remove" aria-label="Remover foto" data-remove-photo="${p.id}">×</button>
      </div>`).join('')
      :'<p class="hint photo-empty">Nenhuma foto ainda — toque em "Adicionar fotos". A primeira vira a capa, a segunda vai pro "sobre", o resto pra galeria. Você muda tocando nos lugares.</p>';
    $$('#photoList .slot-btn').forEach(b=>b.onclick=()=>assignSlot(+b.dataset.photo,b.dataset.slot));
    $$('#photoList [data-remove-photo]').forEach(b=>b.onclick=()=>{
      const i=state.photos.findIndex(x=>x.id===+b.dataset.removePhoto);
      if(i>=0){URL.revokeObjectURL(state.photos[i].url);state.photos.splice(i,1)}
      renderThumbs();updatePreview();
    });
  }
  $$('[data-remove-logo]').forEach(b=>b.onclick=()=>{
    if(state.images.logo)URL.revokeObjectURL(state.images.logo.url);
    state.images.logo=null;renderThumbs();updatePreview();
  });
}
function updatePreviewImages(){
  const logo=$('#miniLogo'),hero=$('#miniHero'),gal=$('#miniGallery'),tag=$('#miniAiTag');
  if(!logo)return;
  if(state.images.logo){logo.src=state.images.logo.url;logo.hidden=false}else logo.hidden=true;
  const capa=photosIn('capa')[0];
  hero.src=capa?capa.url:aiSrc('hero');hero.hidden=false;
  if(tag)tag.hidden=!!capa;
  const sobre=photosIn('sobre')[0], aboutImg=$('#miniAboutImg');
  if(aboutImg){aboutImg.src=sobre?sobre.url:aiSrc('sobre');aboutImg.hidden=false}
  const galPhotos=photosIn('galeria');
  const galSrcs=galPhotos.length?galPhotos.map(p=>p.url):[aiSrc('gal',1)];
  gal.innerHTML=galSrcs.map(s=>`<img src="${s}" alt="" loading="lazy">`).join('');
  const n=niche(), servPhotos=photosIn('servicos'), cardsEl=$('#miniCards');
  if(cardsEl)cardsEl.innerHTML=(n?n.cards:['Serviços','Sobre','Contato']).map((c,i)=>{
    const src=servPhotos[i]?servPhotos[i].url:(i===0&&!servPhotos.length?aiSrc('gal',1):null);
    return src?`<div><img src="${src}" alt="" loading="lazy"><span>${c}</span></div>`:`<div><span>${c}</span></div>`}).join('');
}
$('#upLogo').addEventListener('change',e=>{handleUpload('logo',e.target.files);e.target.value=''});
$('#upPhotos').addEventListener('change',e=>{handleUpload('photos',e.target.files);e.target.value=''});
renderThumbs();

/* ---------- geração do site do cliente ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function clientWhats(){
  let d=$('#fWhats').value.replace(/\D/g,'');
  if(d.length===10||d.length===11)d='55'+d;
  return d;
}
function slugify(s){return (s||'meu-site').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'meu-site'}
const SERVICE_DESC={
 'Limpeza de pele':'Limpeza profunda com avaliação personalizada da sua pele.',
 'Harmonização':'Realce natural, com planejamento e segurança.',
 'Massagem':'Relaxamento e cuidado para corpo e mente.',
 'Divórcio':'Condução humanizada, consensual ou litigiosa.',
 'Guarda':'Proteção dos filhos e acordos justos para a família.',
 'Inventário':'Organização do patrimônio com clareza em cada etapa.',
 'Casamentos':'Cobertura completa do seu dia, sem pose forçada.',
 'Ensaios':'Ensaios que mostram quem você é, com direção leve.',
 'Eventos':'Registro profissional dos momentos que importam.',
 'Banho & tosa':'Banho, tosa e hidratação com carinho e segurança.',
 'Spa pet':'Relaxamento e bem-estar para o seu melhor amigo.',
 'Creche':'Diversão supervisionada enquanto você trabalha.',
 'Corte':'Corte na régua, do clássico ao degradê.',
 'Barba':'Barba desenhada com toalha quente e acabamento.',
 'Combo':'Corte + barba com preço fechado e horário marcado.',
 'Implantes':'Recupere a função e a confiança do seu sorriso.',
 'Clareamento':'Dentes mais brancos com segurança e resultado natural.',
 'Aparelho':'Alinhamento com acompanhamento em cada fase.',
 'Terapia':'Escuta acolhedora, no seu ritmo, presencial ou online.',
 'Ansiedade':'Ferramentas práticas para lidar com a ansiedade.',
 'Casais':'Diálogo e reconstrução da relação com mediação.',
 'Residencial':'Casas pensadas para o seu jeito de viver.',
 'Interiores':'Ambientes bonitos, funcionais e com a sua cara.',
 'Reformas':'Transformação sem dor de cabeça, do projeto à entrega.',
 'Treino':'Treino personalizado para o seu objetivo e nível.',
 'Avaliação':'Avaliação física completa e plano sob medida.',
 'Online':'Acompanhamento de onde você estiver, com constância.',
 'Cardápio':'Pratos feitos com ingredientes frescos, todo dia.',
 'Reservas':'Reserve sua mesa em menos de 1 minuto.',
 'Delivery':'Peça pelo WhatsApp e receba em casa.',
 'Novidades':'Chegaram peças novas — confira as últimas.',
 'Ofertas':'Promoções da semana com preço especial.',
 'Entrega':'Entrega rápida na região, peça pelo WhatsApp.',
 'Serviços':'Atendimento profissional, com qualidade e prazo.',
 'Sobre':'Conheça nossa história e nosso compromisso.',
 'Contato':'Fale com a gente pelo WhatsApp, sem compromisso.'};
function moodFont(mood){
  const radius=mood==='Ousado'?'10px':mood==='Divertido'?'30px':mood==='Minimalista'?'6px':mood==='Elegante'?'22px':'20px';
  return {display:state.font.family,radius,upper:state.font.id==='bebas'?'uppercase':'none'};
}
function generateClientSite(){
  const n=niche()||NICHES[NICHES.length-1];
  const name=$('#fName').value.trim()||'Seu Negócio';
  const city=$('#fCity').value.trim();
  const cityShort=city.split('–')[0].split('-')[0].trim();
  const sender=$('#fSender').value.trim();
  const extra=$('#fExtra').value.trim();
  const p=state.palette, mood=moodFont(state.mood);
  const wa=clientWhats();
  const waLink=msg=>`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`;
  const ctaMsg=`Olá! Vi o site de ${name} e quero mais informações.`;
  const hasLogo=!!state.images.logo, hasHero=true; // hero do cliente ou IA de referencia
  const names=photoFileNames();
  const gallery=photosIn('galeria').length?photosIn('galeria').map(p=>names.get(p.id)):['foto1.jpg'];
  const servImgs=photosIn('servicos').length?photosIn('servicos').map(p=>names.get(p.id)):['servico1.jpg'];
  const secs=state.sections;
  const grad=`linear-gradient(150deg,${p.accent},${p.main})`;
  const initial=esc((name.trim()[0]||'S').toUpperCase());

  const navLinks=[['#inicio','Início']];
  if(secs.has('servicos'))navLinks.push(['#servicos','Serviços']);
  if(secs.has('galeria'))navLinks.push(['#galeria','Galeria']);
  if(secs.has('depoimentos'))navLinks.push(['#depoimentos','Depoimentos']);
  if(secs.has('faq'))navLinks.push(['#faq','FAQ']);
  navLinks.push(['#sobre','Sobre'],['#contato','Contato']);

  let body='';
  body+=`
<header class="top">
  <a class="brand" href="#inicio">${hasLogo?'<img src="logo.png" alt="Logo de '+esc(name)+'">':''}<strong>${esc(name)}</strong></a>
  <nav>${navLinks.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join('')}</nav>
  <a class="btn btn-small" href="${waLink(ctaMsg)}" target="_blank" rel="noopener">Agendar agora</a>
</header>
<main>
<section class="hero" id="inicio">
  <div class="hero-copy reveal">
    <p class="eyebrow">${esc(n.label.toUpperCase())}${cityShort?' · '+esc(cityShort.toUpperCase()):''}</p>
    <h1>${esc(moodCopy().headline)}</h1>
    <p class="lead">${esc(moodCopy().sub)}</p>
    <div class="cta-row">
      <a class="btn" href="${waLink(ctaMsg)}" target="_blank" rel="noopener">Agendar pelo WhatsApp</a>
      ${secs.has('servicos')?'<a class="btn btn-ghost" href="#servicos">Conhecer serviços →</a>':''}
    </div>
    <div class="trust"><span>✦ Atendimento personalizado</span><span>✦ Ambiente acolhedor</span><span>✦ Resultados que valorizam você</span></div>
  </div>
  <div class="hero-media reveal">${hasHero?'<img src="hero.jpg" alt="'+esc(name)+'">':`<div class="hero-art" aria-hidden="true"><span>${n.ico}</span></div>`}</div>
</section>`;

  body+=`
<section class="section" id="sobre"><div class="wrap about-grid">
  <img class="about-img reveal" src="sobre.jpg" alt="${esc(name)}">
  <div class="reveal">
    <p class="eyebrow">Sobre nós</p><h2>Prazer, somos a <em>${esc(name)}</em></h2>
    <p class="sub">${esc(n.label)}${city?' em '+esc(city):''} com atendimento personalizado, qualidade e cuidado em cada detalhe. Agende pelo WhatsApp e venha conhecer.</p>
    <a class="btn" style="margin-top:22px" href="${waLink(ctaMsg)}" target="_blank" rel="noopener">Falar com a gente</a>
  </div>
</div></section>`;

  if(secs.has('servicos'))body+=`
<section class="section" id="servicos"><div class="wrap">
  <p class="eyebrow">Nossos serviços</p><h2>Cuidado completo, <em>do seu jeito.</em></h2>
  <div class="grid">${n.cards.map((c,i)=>`
    <article class="card reveal">
      ${servImgs[i]?`<img src="${servImgs[i]}" alt="${esc(c)}">`:`<div class="card-art" style="background:${grad}"><span>${n.ico}</span></div>`}
      <h3>${esc(c)}</h3><p>${esc(SERVICE_DESC[c]||'Atendimento profissional, com qualidade e prazo.')}</p>
      <a class="card-link" href="${waLink(`Olá! Quero saber mais sobre ${c} em ${name}.`)}" target="_blank" rel="noopener">Pedir pelo WhatsApp →</a>
    </article>`).join('')}
  </div>
</div></section>`;

  if(secs.has('antesdepois'))body+=`
<section class="section alt" id="antes-depois"><div class="wrap">
  <p class="eyebrow">Resultados reais</p><h2>Antes e <em>depois</em></h2>
  <p class="sub">Arraste para comparar. (Troque pelas suas fotos reais de resultado.)</p>
  <div class="ba reveal">
    ${gallery[0]?`<img class="ba-after" src="${gallery[0]}" alt="Depois">`:`<div class="ba-after ba-grad"></div>`}
    ${gallery[1]?`<img class="ba-before" src="${gallery[1]}" alt="Antes">`:`<div class="ba-before ba-grad gray"></div>`}
    <span class="ba-tag left">Antes</span><span class="ba-tag right">Depois</span>
    <input type="range" id="baRange" min="0" max="100" value="50" aria-label="Comparar antes e depois">
  </div>
</div></section>`;

  if(secs.has('galeria'))body+=`
<section class="section" id="galeria"><div class="wrap">
  <p class="eyebrow">Galeria</p><h2>Conheça <em>nosso trabalho</em></h2>
  <div class="gallery">${gallery.length?gallery.map((g,i)=>`<img class="reveal" src="${g}" alt="${esc(name)} — foto ${i+1}" loading="lazy">`).join(''):[1,2,3,4].map(()=>`<div class="gal-art reveal" style="background:${grad}"><span>${n.ico}</span></div>`).join('')}</div>
</div></section>`;

  if(secs.has('loja'))body+=`
<section class="section alt" id="catalogo"><div class="wrap">
  <p class="eyebrow">Catálogo</p><h2>Peça pelo <em>WhatsApp</em></h2>
  <div class="grid">${n.cards.map((c,i)=>`
    <article class="card reveal">
      ${servImgs[i]?`<img src="${servImgs[i]}" alt="${esc(c)}">`:`<div class="card-art" style="background:${grad}"><span>${n.ico}</span></div>`}
      <h3>${esc(c)}</h3><p>Consulte disponibilidade e valores pelo WhatsApp.</p>
      <a class="card-link" href="${waLink(`Olá! Tenho interesse em ${c}. Pode me passar mais detalhes?`)}" target="_blank" rel="noopener">Tenho interesse →</a>
    </article>`).join('')}
  </div>
</div></section>`;

  if(secs.has('agendamento'))body+=`
<section class="section alt" id="agendamento"><div class="wrap narrow">
  <p class="eyebrow">Agendamento</p><h2>Reserve seu <em>horário</em></h2>
  <form id="bookForm" class="form reveal">
    <label>Seu nome<input name="nome" required placeholder="Como te chamamos?"></label>
    <label>Serviço<select name="servico">${n.cards.map(c=>`<option>${esc(c)}</option>`).join('')}<option>Outro</option></select></label>
    <label>Dia preferido<input name="dia" type="date"></label>
    <label>Horário preferido<input name="hora" type="time"></label>
    <button class="btn" type="submit">Pedir agendamento no WhatsApp</button>
  </form>
</div></section>`;

  if(secs.has('formulario'))body+=`
<section class="section" id="triagem"><div class="wrap narrow">
  <p class="eyebrow">Atendimento inteligente</p><h2>Conte pra gente <em>o que você precisa</em></h2>
  <form id="triageForm" class="form reveal">
    <label>Seu nome<input name="nome" required placeholder="Seu nome"></label>
    <label>O que você procura?<select name="busca">${n.cards.map(c=>`<option>${esc(c)}</option>`).join('')}<option>Só uma orientação</option></select></label>
    <label>Qual a urgência?<select name="urgencia"><option>Sem pressa</option><option>Esta semana</option><option>Urgente</option></select></label>
    <label>Resumo rápido<textarea name="resumo" rows="3" placeholder="Conte em poucas linhas…"></textarea></label>
    <button class="btn" type="submit">Enviar e falar no WhatsApp</button>
  </form>
</div></section>`;

  if(secs.has('precos'))body+=`
<section class="section" id="precos"><div class="wrap">
  <p class="eyebrow">Investimento</p><h2>Valores <em>claros</em></h2>
  <div class="grid">${n.cards.map(c=>`
    <article class="card price reveal"><h3>${esc(c)}</h3><p class="value">Consulte</p>
    <p>${esc(SERVICE_DESC[c]||'')}</p>
    <a class="card-link" href="${waLink(`Olá! Qual o valor de ${c}?`)}" target="_blank" rel="noopener">Pedir valor →</a></article>`).join('')}
  </div>
  <p class="sub center">Formas de pagamento e pacotes pelo WhatsApp.</p>
</div></section>`;

  if(secs.has('depoimentos'))body+=`
<section class="section alt" id="depoimentos"><div class="wrap">
  <p class="eyebrow">Depoimentos</p><h2>Quem conhece, <em>recomenda</em></h2>
  <div class="grid">
    <blockquote class="reveal">“Atendimento impecável do início ao fim. Recomendo de olhos fechados.”<cite>Cliente satisfeita</cite></blockquote>
    <blockquote class="reveal">“Profissionalismo e carinho em cada detalhe. Virei cliente fiel.”<cite>Cliente fiel</cite></blockquote>
    <blockquote class="reveal">“Agendei pelo WhatsApp em minutos e o resultado superou o esperado.”<cite>Nova cliente</cite></blockquote>
  </div>
</div></section>`;

  if(extra)body+=`
<section class="section" id="recado"><div class="wrap narrow">
  <p class="eyebrow">Um recado</p><h2>Feito <em>pra você</em></h2>
  <p class="extra reveal">${esc(extra).replace(/\n/g,'<br>')}</p>
</div></section>`;

  if(secs.has('faq'))body+=`
<section class="section alt" id="faq"><div class="wrap narrow">
  <p class="eyebrow">Dúvidas frequentes</p><h2>Perguntas <em>frequentes</em></h2>
  <details><summary>Como faço para agendar?</summary><p>É só chamar no WhatsApp pelos botões desta página — respondemos rapidinho.</p></details>
  <details><summary>Preciso agendar com antecedência?</summary><p>Recomendamos agendar para garantir o melhor horário, mas sempre tentamos encaixar.</p></details>
  <details><summary>Quais as formas de pagamento?</summary><p>Aceitamos Pix e cartão. Consulte condições pelo WhatsApp.</p></details>
  <details><summary>Onde vocês ficam?</summary><p>${city?'Estamos em '+esc(city)+'.':'Chame no WhatsApp que passamos o endereço certinho.'}</p></details>
</div></section>`;

  if(secs.has('mapa'))body+=`
<section class="section" id="mapa"><div class="wrap">
  <p class="eyebrow">Como chegar</p><h2>Estamos <em>perto de você</em></h2>
  <p class="sub">${esc(name)}${city?' · '+esc(city):''}</p>
  <iframe class="map reveal" title="Mapa" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(name+' '+city)}&output=embed"></iframe>
</div></section>`;

  body+=`
<section class="section final" id="contato"><div class="wrap narrow center">
  <h2>Pronto para <em>começar?</em></h2>
  <p class="sub center">Chame agora no WhatsApp e garanta seu horário.</p>
  <a class="btn btn-big" href="${waLink(ctaMsg)}" target="_blank" rel="noopener">Falar no WhatsApp</a>
</div></section>
</main>
<footer>
  ${hasLogo?'<img class="foot-logo" src="logo.png" alt="">':''}
  <strong>${esc(name)}</strong>
  <p>${esc(n.label)}${city?' · '+esc(city):''}</p>
  <small>© <span id="year"></span> ${esc(name)} · Site criado com a Kliq</small>
</footer>
<a class="wa-float" href="${waLink(ctaMsg)}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${WA_SVG}</a>
<script src="script.js"><\/script>`;

  const html=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)} — ${esc(n.label)}${cityShort?' em '+esc(cityShort):''}</title>
<meta name="description" content="${esc(name)}: ${esc(moodCopy().headline)} Agende pelo WhatsApp.">
<link rel="icon" href="favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600;700&family=${state.font.google}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>${body}
</body>
</html>
`;
  return {html,css:clientCSS(p,mood),js:clientJS(wa,name),name,n,city,sender,extra,wa};
}
const WA_SVG='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 27l5.6-1.4c1.7 1 3.7 1.5 5.8 1.5 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.7 9.7 0 0 1-1.6-5.2C6.4 9.4 10.7 5.1 16 5.1s9.6 4.3 9.6 9.6-4.3 10-9.6 10zm5.3-7.2c-.3-.1-1.7-.8-2-1-.3-.1-.5-.1-.7.2l-1 1.2c-.2.2-.3.2-.6.1a7.9 7.9 0 0 1-3.9-3.4c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.1-1.4 0-.2-.2-.2-.5-.4z"/></svg>';
function clientCSS(p,mood){return `
:root{--bg:${p.bg};--main:${p.main};--accent:${p.accent};--text:${p.text};--radius:${mood.radius}}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:Inter,system-ui,sans-serif;background:var(--bg);color:var(--text);line-height:1.55;overflow-x:hidden}
[hidden]{display:none!important}
h1,h2,h3{font-family:${mood.display};line-height:1.1;text-transform:${mood.upper}}
h2{font-size:clamp(1.9rem,4.5vw,3rem)}
h2 em{color:var(--accent);font-style:italic}
.wrap{max-width:1120px;margin:0 auto;padding:0 22px}
.wrap.narrow{max-width:760px}
.center{text-align:center}
.section{padding:84px 0}
.section.alt{background:color-mix(in srgb,var(--accent) 10%,var(--bg))}
.eyebrow{letter-spacing:.22em;font-size:.72rem;font-weight:800;color:var(--accent);text-transform:uppercase;margin-bottom:14px}
.sub{opacity:.8;margin-top:14px;max-width:60ch}
.sub.center{margin-left:auto;margin-right:auto}
.btn{display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--accent),var(--main));color:#fff;font-weight:700;font-family:Sora,sans-serif;padding:15px 28px;border-radius:999px;text-decoration:none;border:0;cursor:pointer;font-size:1rem;box-shadow:0 12px 28px rgba(0,0,0,.18);transition:transform .2s}
.btn:hover{transform:translateY(-2px)}
.btn-big{padding:18px 36px;font-size:1.08rem}
.btn-small{padding:10px 20px;font-size:.9rem}
.btn-ghost{background:transparent;color:var(--main);border:1.5px solid var(--accent);box-shadow:none}
.top{position:fixed;inset:0 0 auto;z-index:40;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 24px;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px)}
.brand{display:flex;align-items:center;gap:10px;color:var(--text);text-decoration:none;font-family:Sora,sans-serif;font-size:1.15rem;min-width:0}
.brand img{width:42px;height:42px;object-fit:contain;border-radius:10px}
.top nav{display:flex;gap:26px}
.top nav a{color:var(--text);text-decoration:none;font-weight:600;opacity:.85}
.top nav a:hover{color:var(--accent);opacity:1}
.hero{max-width:1180px;margin:0 auto;padding:150px 24px 80px;display:grid;grid-template-columns:1.05fr .95fr;gap:40px;align-items:center}
.hero h1{font-size:clamp(2.4rem,5.5vw,4rem)}
.lead{margin:22px 0 30px;font-size:1.12rem;opacity:.85;max-width:50ch}
.cta-row{display:flex;gap:14px;flex-wrap:wrap}
.trust{display:flex;gap:18px;flex-wrap:wrap;margin-top:34px;font-weight:600;font-size:.9rem;opacity:.85}
.hero-media img{width:100%;height:min(560px,70vh);object-fit:cover;border-radius:calc(var(--radius) + 8px);display:block;box-shadow:0 34px 80px rgba(0,0,0,.22)}
.hero-art{height:min(560px,70vh);border-radius:calc(var(--radius) + 8px);background:linear-gradient(150deg,var(--accent),var(--main));display:grid;place-items:center;box-shadow:0 34px 80px rgba(0,0,0,.22)}
.hero-art span{font-size:7rem;filter:drop-shadow(0 18px 30px rgba(0,0,0,.3))}
.about-grid{display:grid;grid-template-columns:.95fr 1.05fr;gap:42px;align-items:center}
.about-img{width:100%;height:min(440px,60vh);object-fit:cover;border-radius:calc(var(--radius) + 8px);display:block;box-shadow:0 28px 64px rgba(0,0,0,.18)}
@media(max-width:860px){.about-grid{grid-template-columns:1fr}}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin-top:42px}
.card{background:#fff;color:#241a14;border-radius:var(--radius);overflow:hidden;box-shadow:0 14px 38px rgba(0,0,0,.10);padding-bottom:24px}
.card img{width:100%;height:200px;object-fit:cover;display:block}
.card-art{height:200px;display:grid;place-items:center}
.card-art span{font-size:4rem}
.card h3{padding:22px 24px 8px;font-size:1.3rem}
.card p{padding:0 24px;opacity:.8}
.card .value{font-family:Sora,sans-serif;font-size:2rem;font-weight:800;color:var(--main);opacity:1}
.card-link{display:inline-block;margin:16px 24px 0;color:var(--main);font-weight:800;text-decoration:none}
.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-top:42px}
.gallery img{width:100%;height:260px;object-fit:cover;border-radius:var(--radius);display:block}
.gal-art{height:260px;border-radius:var(--radius);display:grid;place-items:center}
.gal-art span{font-size:4rem}
.ba{position:relative;margin-top:36px;border-radius:var(--radius);overflow:hidden;height:min(520px,70vh);box-shadow:0 24px 60px rgba(0,0,0,.18)}
.ba img,.ba-grad{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ba-grad{background:linear-gradient(150deg,var(--accent),var(--main))}
.ba-grad.gray{background:linear-gradient(150deg,#9a9a9a,#5c5c5c);filter:grayscale(1)}
.ba-before{clip-path:inset(0 50% 0 0)}
.ba input{position:absolute;inset:auto 0 18px;width:92%;margin:0 4%;accent-color:var(--accent);height:28px;cursor:ew-resize}
.ba-tag{position:absolute;top:16px;background:rgba(0,0,0,.55);color:#fff;font-weight:700;padding:5px 14px;border-radius:999px;font-size:.82rem}
.ba-tag.left{left:16px}.ba-tag.right{right:16px}
.form{display:grid;gap:16px;margin-top:36px;background:#fff;color:#241a14;padding:30px;border-radius:var(--radius);box-shadow:0 16px 44px rgba(0,0,0,.10)}
.form label{font-weight:600;display:block}
.form input,.form select,.form textarea{width:100%;margin-top:7px;padding:14px 15px;border:2px solid #eee3d6;border-radius:12px;font:inherit;background:#fffdf9;color:#241a14}
.form input:focus,.form select:focus,.form textarea:focus{outline:none;border-color:var(--accent)}
blockquote{background:#fff;color:#241a14;border-radius:var(--radius);padding:30px;font-size:1.12rem;box-shadow:0 14px 38px rgba(0,0,0,.09)}
blockquote cite{display:block;font-style:normal;font-weight:700;color:var(--main);margin-top:16px;font-size:.9rem}
.extra{font-size:1.15rem;margin-top:20px;opacity:.9}
details{background:#fff;color:#241a14;border-radius:16px;padding:20px 24px;margin-top:12px;box-shadow:0 8px 24px rgba(0,0,0,.07)}
summary{font-weight:700;font-family:Sora,sans-serif;cursor:pointer}
details p{margin-top:10px;opacity:.82}
.map{width:100%;height:380px;border:0;border-radius:var(--radius);margin-top:32px}
.final{background:linear-gradient(150deg,var(--main),var(--accent));color:#fff}
.final h2 em{color:#fff;text-decoration:underline}
.final .btn{background:#fff;color:var(--main);margin-top:30px}
footer{padding:56px 24px 110px;text-align:center;display:grid;gap:10px;justify-items:center}
.foot-logo{width:64px;height:64px;object-fit:contain}
footer small{opacity:.6}
.wa-float{position:fixed;right:20px;bottom:20px;z-index:60;width:62px;height:62px;border-radius:50%;background:#25D366;display:grid;place-items:center;box-shadow:0 16px 38px rgba(37,211,102,.45)}
.wa-float svg{width:34px;height:34px}
.reveal{opacity:0;transform:translateY(24px);transition:opacity .7s ease,transform .7s ease}
.reveal.in{opacity:1;transform:none}
@media(max-width:860px){.top nav{display:none}.hero{grid-template-columns:1fr;padding-top:118px}.section{padding:64px 0}.top .btn-small{display:none}}
`}
function clientJS(wa,name){return `
// Site de ${name} — gerado pelo montador Kliq
const WA='${wa}';
document.getElementById('year').textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const range=document.getElementById('baRange');
if(range){const before=document.querySelector('.ba-before');
  const apply=()=>before.style.clipPath='inset(0 '+(100-range.value)+'% 0 0)';
  range.addEventListener('input',apply);apply();}
function sendWhats(text){window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(text),'_blank')}
const book=document.getElementById('bookForm');
if(book)book.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(book);
  sendWhats('Olá! Sou '+(f.get('nome')||'')+'. Quero agendar: '+(f.get('servico')||'')+
   (f.get('dia')?' no dia '+f.get('dia'):'')+(f.get('hora')?' às '+f.get('hora'):'')+'. Pode confirmar?')});
const triage=document.getElementById('triageForm');
if(triage)triage.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(triage);
  sendWhats('Olá! Sou '+(f.get('nome')||'')+'. Procuro: '+(f.get('busca')||'')+
   '. Urgência: '+(f.get('urgencia')||'')+'. '+(f.get('resumo')||''))});
`}

/* ---------- ZIP (store, sem biblioteca) + exportação ---------- */
const CRC_TABLE=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(bytes){let c=0xFFFFFFFF;for(let i=0;i<bytes.length;i++)c=CRC_TABLE[(c^bytes[i])&0xFF]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function makeZipBlob(files){ // files: [{name, data:Uint8Array}]
  const enc=new TextEncoder(),now=new Date();
  const dosTime=((now.getHours()&31)<<11)|((now.getMinutes()&63)<<5)|((Math.floor(now.getSeconds()/2))&31);
  const dosDate=(((Math.max(0,now.getFullYear()-1980))&127)<<9)|(((now.getMonth()+1)&15)<<5)|(now.getDate()&31);
  const chunks=[],central=[];let offset=0;
  for(const f of files){
    const nameBytes=enc.encode(f.name),crc=crc32(f.data),size=f.data.length;
    const local=new DataView(new ArrayBuffer(30));
    local.setUint32(0,0x04034b50,true);local.setUint16(4,20,true);local.setUint16(6,0x0800,true);
    local.setUint16(8,0,true);local.setUint16(10,dosTime,true);local.setUint16(12,dosDate,true);
    local.setUint32(14,crc,true);local.setUint32(18,size,true);local.setUint32(22,size,true);
    local.setUint16(26,nameBytes.length,true);local.setUint16(28,0,true);
    chunks.push(new Uint8Array(local.buffer),nameBytes,f.data);
    const cen=new DataView(new ArrayBuffer(46));
    cen.setUint32(0,0x02014b50,true);cen.setUint16(4,20,true);cen.setUint16(6,20,true);
    cen.setUint16(8,0x0800,true);cen.setUint16(10,0,true);cen.setUint16(12,dosTime,true);
    cen.setUint16(14,dosDate,true);cen.setUint32(16,crc,true);cen.setUint32(20,size,true);
    cen.setUint32(24,size,true);cen.setUint16(28,nameBytes.length,true);
    cen.setUint32(42,offset,true);
    central.push(new Uint8Array(cen.buffer),nameBytes);
    offset+=30+nameBytes.length+size;
  }
  const centralSize=central.reduce((a,c)=>a+c.length,0);
  const end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);
  end.setUint32(12,centralSize,true);end.setUint32(16,offset,true);
  return new Blob([...chunks,...central,new Uint8Array(end.buffer)],{type:'application/zip'});
}
async function buildClientZip(){
  const site=generateClientSite();
  const enc=new TextEncoder();
  const secs=SECTIONS.filter(s=>state.sections.has(s.id)).map(s=>s.label).join(', ');
  const readme=
`SITE DE ${site.name.toUpperCase()} — gerado pelo montador Kliq
==================================================

O QUE TEM NESTE ZIP
- briefing.txt -> escolhas e pedido do cliente (base do site)
- index.html   -> a página do site
- style.css    -> o visual (cores ${state.palette.label}: principal ${state.palette.main}, destaque ${state.palette.accent}, fundo ${state.palette.bg}; clima ${state.mood}; tipografia ${state.font.label})
- script.js    -> animações, formulários e botões de WhatsApp
- favicon.svg  -> ícone da aba do navegador
${effectiveImages().map(i=>'- '+i.name+'  ['+i.origin+']').join('\n')}
(imagens marcadas IA sao referencia gerada: troque pelas fotos reais do cliente mantendo os nomes)

DADOS DO PEDIDO
- Negócio: ${site.name}
- Ramo: ${site.n.label}
- Cidade: ${site.city||'—'}
- WhatsApp do negócio (botões do site): ${$('#fWhats').value.trim()} (${site.wa})
- Quem pediu: ${site.sender||'—'}
- Seções: ${secs}
- Tipografia: ${state.font.label}
- Modelo base do ramo: ${protoFor()?protoFor().name+' — '+protoFor().url:'—'}
- Fotos por lugar: ${imageOriginLine()}
${site.extra?'\nO QUE O CLIENTE QUER A MAIS:\n'+site.extra+'\n':''}
COMO PUBLICAR (GitHub Pages)
1. Crie um repositório público novo (sem README).
2. Envie TODOS os arquivos deste ZIP soltos na raiz do repositório.
3. Settings > Pages > Branch: main / (root) > Save.
4. Aguarde ~1 minuto e abra o endereço publicado.

Para trocar textos/fotos: edite index.html ou substitua as imagens
mantendo os mesmos nomes (logo.png, hero.jpg, foto1.jpg...).
`;
  const initial=esc((site.name.trim()[0]||'S').toUpperCase());
  const favicon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${state.palette.main}"/><text x="32" y="44" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#fff" text-anchor="middle">${initial}</text></svg>`;
  const briefing=buildMessage()+'\n\n---\nArquivo gerado pelo montador Kliq: base do site + imagens (cliente e/ou IA de referencia, marcadas acima). A Kliq finaliza e publica apos aprovacao.\n';
  const files=[
    {name:'briefing.txt',data:enc.encode(briefing)},
    {name:'index.html',data:enc.encode(site.html)},
    {name:'style.css',data:enc.encode(site.css)},
    {name:'script.js',data:enc.encode(site.js)},
    {name:'favicon.svg',data:enc.encode(favicon)},
    {name:'README.txt',data:enc.encode(readme)},
  ];
  if(state.images.logo)files.push({name:'logo.png',data:new Uint8Array(await state.images.logo.blob.arrayBuffer())});
  // hero/galeria: foto do cliente se enviou; senao imagem IA do ramo convertida p/ jpg
  async function aiJpegBytes(src,maxSide){
    const resp=await fetch(src);if(!resp.ok)throw new Error('imagem IA nao carregou: '+src);
    const blob=await resp.blob();
    const jpg=await compressImage(new File([blob],'ia.webp',{type:blob.type||'image/webp'}),maxSide,'image/jpeg',0.85);
    return new Uint8Array(await jpg.arrayBuffer());
  }
  const names=photoFileNames();
  async function photoBytes(photo,aiMax){
    return photo?new Uint8Array(await photo.blob.arrayBuffer()):await aiJpegBytes(aiSrc('hero'),aiMax);
  }
  files.push({name:'hero.jpg',data:await photoBytes(photosIn('capa')[0],1400)});
  files.push({name:'sobre.jpg',data:await photoBytes(photosIn('sobre')[0],1200)});
  const serv=photosIn('servicos');
  if(serv.length){for(const p of serv)files.push({name:names.get(p.id),data:new Uint8Array(await p.blob.arrayBuffer())})}
  else files.push({name:'servico1.jpg',data:await aiJpegBytes(aiSrc('gal',1),1000)});
  const gal=photosIn('galeria');
  if(gal.length){for(const p of gal)files.push({name:names.get(p.id),data:new Uint8Array(await p.blob.arrayBuffer())})}
  else files.push({name:'foto1.jpg',data:await aiJpegBytes(aiSrc('gal',1),1000)});
  const blob=makeZipBlob(files);
  return {blob,fileName:`site-${slugify(site.name)}.zip`,files:files.map(f=>f.name)};
}
function downloadBlob(blob,fileName){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=fileName;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
function setSendStatus(t){const el=$('#sendStatus');if(el)el.textContent=t}
function validSender(){
  if(!$('#fSender').value.trim()){$('#builderError').textContent='So falta o seu nome pra gente te chamar direito.';return false}
  $('#builderError').textContent='';return true;
}
let zipBusy=false;
async function withZip(fn){
  if(zipBusy||!validSender())return;
  zipBusy=true;setSendStatus('Preparando o arquivo com a base e suas imagens...');
  try{await fn(await buildClientZip())}
  catch(err){console.error(err);setSendStatus('Algo deu errado ao preparar o envio. Tente de novo.')}
  finally{zipBusy=false}
}
/* ---------- envio garantido: upload do ZIP + link na mensagem ----------
   O navigator.share de arquivo nao entrega em todo aparelho. Caminho
   garantido: sobe o ZIP pra um servico temporario (CORS liberado) e
   coloca o LINK de download na mensagem do WhatsApp pro Carlos baixar.
   Cliente nao ve botao de download; o link vai so na mensagem. */
async function uploadZip(blob,fileName){
  const tries=[
    async()=>{ // litterbox: link DIRETO de download, sem pagina de ads (72h)
      const fd=new FormData();
      fd.append('reqtype','fileupload');fd.append('time','72h');
      fd.append('fileToUpload',blob,fileName);
      const r=await fetch('https://litterbox.catbox.moe/resources/internals/api.php',{method:'POST',body:fd});
      if(!r.ok)throw new Error('litterbox '+r.status);
      const t=(await r.text()).trim();
      if(!/^https?:\/\//.test(t))throw new Error('litterbox sem url');
      return t;
    },
    async()=>{ // tmpfiles: converte pra link /dl/ de download direto
      const fd=new FormData();fd.append('file',blob,fileName);
      const r=await fetch('https://tmpfiles.org/api/v1/upload',{method:'POST',body:fd});
      if(!r.ok)throw new Error('tmpfiles '+r.status);
      const j=await r.json();
      if(!j||!j.data||!j.data.url)throw new Error('tmpfiles sem url');
      return j.data.url.replace('tmpfiles.org/','tmpfiles.org/dl/');
    },
    async()=>{ // catbox: link direto (reserva)
      const fd=new FormData();
      fd.append('reqtype','fileupload');
      fd.append('fileToUpload',blob,fileName);
      const r=await fetch('https://catbox.moe/user/api.php',{method:'POST',body:fd});
      if(!r.ok)throw new Error('catbox '+r.status);
      const t=(await r.text()).trim();
      if(!/^https?:\/\//.test(t))throw new Error('catbox sem url');
      return t;
    },
  ];
  let lastErr;
  for(const t of tries){
    try{
      const url=await Promise.race([t(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),45000))]);
      if(url)return url;
    }catch(e){lastErr=e;console.warn('upload falhou, tentando outro servico',e)}
  }
  throw lastErr||new Error('upload falhou');
}
$('#btnSendWhats').onclick=()=>withZip(async({blob,fileName,files})=>{
  const file=new File([blob],fileName,{type:'application/zip'});
  let link=null;
  setSendStatus('Enviando o arquivo com a base e suas imagens... nao feche a pagina.');
  try{ link=await uploadZip(blob,fileName); }catch(e){ console.error(e); }
  if(link){
    const text=buildMessage()+
      '\n\nBAIXAR O ZIP DA BASE (HTML, CSS, JS e imagens):\n'+link+
      '\n(arquivo temporario: baixe logo, Carlos)';
    setSendStatus('Arquivo enviado! Abrindo o WhatsApp da Kliq com a mensagem e o link do ZIP. E so tocar em enviar.');
    window.open('https://wa.me/5519989552362?text='+encodeURIComponent(text),'_blank');
    return;
  }
  // Upload falhou (sem internet/servico fora): tenta compartilhar o arquivo.
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    setSendStatus('O envio automatico falhou. Abrindo o compartilhamento: escolha WhatsApp, depois o contato da Kliq, e toque em enviar. O arquivo vai junto.');
    try{
      await navigator.share({files:[file],title:'Base do meu site - Kliq',text:buildMessage()});
      setSendStatus('Pronto! Se voce escolheu o WhatsApp da Kliq e tocou em enviar, a base e suas imagens ja foram.');
      return;
    }catch(err){
      if(err&&err.name==='AbortError'){setSendStatus('Envio cancelado. Toque no botao verde de novo pra tentar.');return}
    }
  }
  // Ultimo recurso: salva o arquivo de envio pra anexar pelo clipe.
  downloadBlob(blob,fileName);
  setSendStatus('Nao consegui enviar automatico. Salvei o arquivo de envio ('+fileName+') e abri o WhatsApp da Kliq: toque no clipe de anexo, escolha esse arquivo e envie.');
  window.open('https://wa.me/5519989552362?text='+encodeURIComponent(buildMessage()),'_blank');
});
window.__kliqBuilder={state,buildClientZip,generateClientSite,imageList,protoFor,setPreviewView,get previewView(){return previewView}};



/* ---------- montador: secao normal na pagina, sem popup (v12) ---------- */

/* ---------- header + menu mobile ---------- */
const topBar=$('.top'), burgerBtn=$('#burgerBtn'), mobileMenu=$('#mobileMenu');
const onScrollTop=()=>topBar.classList.toggle('scrolled',window.scrollY>24);
window.addEventListener('scroll',onScrollTop,{passive:true}); onScrollTop();
if(burgerBtn&&mobileMenu){
  const setMenu=open=>{
    mobileMenu.hidden=!open;
    burgerBtn.classList.toggle('open',open);
    burgerBtn.setAttribute('aria-expanded',open?'true':'false');
    burgerBtn.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
    document.body.classList.toggle('menu-open',open);
  };
  burgerBtn.onclick=()=>setMenu(mobileMenu.hidden);
  $$('#mobileMenu a').forEach(a=>a.onclick=()=>setMenu(false));
}

/* ---------- prévia: celular / PC / tela toda ---------- */
const previewStage=$('#previewStage');window.__pvStage=previewStage;
function setPreviewMode(mode){
  if(!previewStage) return;
  previewStage.classList.toggle('mode-phone',mode==='phone');
  previewStage.classList.toggle('mode-pc',mode==='pc');
  document.querySelector('.builder')?.classList.toggle('builder-pc',mode==='pc');
  $('#pvPhone').classList.toggle('active',mode==='phone');
  $('#pvPc').classList.toggle('active',mode==='pc');
}
if(previewStage){
  const pvMq=window.matchMedia('(max-width:920px)');
  const applyPvMq=()=>{ if(pvMq.matches) setPreviewMode('phone'); };
  if(pvMq.addEventListener)pvMq.addEventListener('change',applyPvMq);
  applyPvMq();
  $('#pvPhone').onclick=()=>setPreviewMode('phone');
  $('#pvPc').onclick=()=>{ if(!pvMq.matches)setPreviewMode('pc'); };
  const pvToggle=$('#pvToggle'), previewWrap=document.querySelector('.preview-wrap');
  if(pvToggle&&previewWrap){
    pvToggle.onclick=()=>{
      const collapsed=previewWrap.classList.toggle('is-collapsed');
      pvToggle.textContent=collapsed?'Ver prévia':'Esconder prévia';
      pvToggle.setAttribute('aria-expanded',collapsed?'false':'true');
    };
  }
  const builderSection=document.querySelector('#montador');
  if(builderSection&&'IntersectionObserver' in window){
    new IntersectionObserver(entries=>{
      document.body.classList.toggle('builder-in-view',entries.some(e=>e.isIntersecting));
    },{threshold:.04}).observe(builderSection);
  }
  const exitFull=()=>{
    previewStage.classList.remove('is-full');
    document.body.classList.remove('preview-full-open');
    if(document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  };
  $('#pvFull').onclick=async()=>{
    previewStage.classList.add('is-full');
    document.body.classList.add('preview-full-open');
    try{ await previewStage.requestFullscreen(); }catch(e){ /* fallback: overlay tela toda */ }
  };
  $('#pvClose').onclick=exitFull;
  document.addEventListener('fullscreenchange',()=>{
    if(!document.fullscreenElement){
      previewStage.classList.remove('is-full');
      document.body.classList.remove('preview-full-open');
    }
  });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') exitFull(); });
}

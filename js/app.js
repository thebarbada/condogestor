function mn(){
var nav=document.getElementById("nav");
var a;
if(U.p==="g"){
a=[["ini","fa-home","Inicio"],["eq","fa-users","Equipe"],
["rh","fa-money-bill","RH"],["ch","fa-ticket","Chamados"],
["msg","fa-comments","Chat"],["cf","fa-cog","Config"]];
}else if(U.p==="f"){
a=[["ini","fa-home","Inicio"],["vg","fa-car","Vagas"],
["rs","fa-calendar","Reservas"],["pt","fa-fingerprint","Ponto"],
["rh","fa-file-invoice","Meu CC"],["msg","fa-comments","Chat"],
["ch","fa-ticket","Cham."]];
}else{
a=[["ini","fa-home","Inicio"],["vg","fa-car","Vagas"],
["rs","fa-calendar","Reservas"],["msg","fa-comments","Chat"]];
}
var h="";
for(var i=0;i<a.length;i++){
var badge="";
if(a[i][0]==="msg"){
var nl=contNaoLidas();
if(nl>0)badge='<span class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center">'+nl+"</span>";
}
if(a[i][0]==="ch"){
var ab=D.chamados.filter(function(c){return c.status!=="resolvido"}).length;
if(ab>0)badge='<span class="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white text-[9px] rounded-full flex items-center justify-center">'+ab+"</span>";
}
h+='<button data-a="'+a[i][0]+'" class="tab relative flex-1 flex flex-col items-center py-2 '+(i===0?"active":"text-gray-400")+'">';
h+='<i class="fas '+a[i][1]+' text-lg mb-1"></i>';
h+='<span class="text-[9px] font-medium">'+a[i][2]+"</span>"+badge+"</button>";
}
nav.innerHTML=h;
var bs=nav.querySelectorAll(".tab");
for(var j=0;j<bs.length;j++){
bs[j].addEventListener("click",function(){
for(var k=0;k<bs.length;k++){bs[k].classList.remove("active","text-blue-600");bs[k].classList.add("text-gray-400")}
this.classList.add("active","text-blue-600");this.classList.remove("text-gray-400");
ir(this.getAttribute("data-a"));
});
}
}

function ir(a){
var ts={ini:"Inicio",eq:"Equipe",rh:"RH",ch:"Chamados",
pt:"Meu Ponto",cf:"Configuracoes",vg:"Estacionamento",
vi:"Visitantes",msg:"Chat",rs:"Reservas"};
document.getElementById("tit").textContent=ts[a]||"Inicio";
var c=document.getElementById("c");
if(a==="ini")c.innerHTML=rIni();
else if(a==="eq")c.innerHTML=rEq();
else if(a==="rh"){
if(U.p==="f")c.innerHTML=rMeuCC();
else c.innerHTML=rRh();
}
else if(a==="ch")c.innerHTML=rCh();
else if(a==="pt")c.innerHTML=rPt();
else if(a==="cf")c.innerHTML=rCf();
else if(a==="vg"){
if(U.p==="m")c.innerHTML=rVgMorador();
else c.innerHTML=rVg();
}
else if(a==="vi")c.innerHTML=rVi();
else if(a==="msg")c.innerHTML=rMsg();
else if(a==="rs")c.innerHTML=rReservas();
setTimeout(function(){
if(a==="rh"&&U.p==="f"){
var bImp=document.getElementById("bImp");
if(bImp)bImp.addEventListener("click",function(){window.print()});
var bVol=document.getElementById("bVol");
if(bVol)bVol.addEventListener("click",function(){ir("ini")});
}
},0);
}

function contNaoLidas(){
var c=0;
for(var i=0;i<D.msgs.length;i++){
var m=D.msgs[i];
if(!m.lido){
if(U.p==="g"&&m.apto.indexOf("func_")===0&&m.de!=="Gestor")c++;
else if(U.p==="f"&&m.apto.indexOf("func_")===-1&&m.de!=="Portaria"&&m.de!=="Gestor")c++;
else if(U.p==="m"&&m.de!=="Morador (Apto "+U.apto+")")c++;
}
}
return c;
}

function rIni(){
var h="";
if(U.p==="f"){
var f=D.func.filter(function(x){return x.id===U.id})[0];
var d=ds();var e=f.esc[d];
var dias=["Dom","Seg","Ter","Qua","Qui","Sex","Sab"];
var eh="";
for(var i=0;i<7;i++){
var co=f.esc[i].d==="Folga"?"text-green-600":(f.esc[i].d==="Noite"?"text-indigo-600":"text-blue-600");
var ro=f.esc[i].d==="Folga"?"FOL":(f.esc[i].d==="Dia"?"DIA":"NOI");
var dt=i===d?"ring-2 ring-blue-500 rounded-lg":"";
eh+='<div class="text-center p-1 '+dt+'"><p class="text-[10px] text-gray-400">'+dias[i]+"</p>";
eh+='<p class="text-[10px] font-bold '+co+'">'+ro+"</p>";
eh+='<p class="text-[9px] text-gray-400">'+(f.esc[i].h||"")+"</p></div>";
}
var tr=e.d==="Folga"?"FOLGA HOJE":"Trabalho - "+e.h;
h+='<div class="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white mb-6">';
h+='<p class="text-blue-100 text-sm">Ola, '+f.nome+"</p>";
h+='<p class="text-xl font-bold mt-2">'+tr+"</p></div>";
h+='<h3 class="font-bold text-gray-800 mb-3">Minha Escala</h3>';
h+='<div class="grid grid-cols-7 gap-1 bg-white rounded-2xl p-3 shadow-sm mb-6">'+eh+"</div>";
}
var resF=D.reservas.filter(function(r){return r.data>=hj()&&(r.status==="aprovada"||!r.status)}).sort(function(a,b){return a.data.localeCompare(b.data)});
if(resF.length){
h+='<div class="bg-gradient-to-r from-pink-500 to-rose-500 rounded-3xl p-5 text-white mb-6 shadow-lg">';
h+='<h3 class="font-bold text-lg mb-3"><i class="fas fa-calendar-alt mr-2"></i>Proximas Reservas</h3>';
for(var i=0;i<Math.min(3,resF.length);i++){
var r=resF[i];
h+='<div class="bg-white/20 rounded-xl p-3 mb-2">';
h+='<p class="text-sm font-bold">'+r.area+"</p>";
h+='<p class="text-xs opacity-90 mt-1">'+r.data+" - "+r.hora+"</p>";
h+='<p class="text-xs opacity-75 mt-1">Apto '+r.apto+(r.criadoPor?' • '+r.criadoPor:'')+"</p>";
h+="</div>";
}
h+="</div>";
}
var ativos=D.chamados.filter(function(c){return c.status!=="resolvido"});
if(ativos.length){
h+='<div class="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-5 text-white mb-6 shadow-lg">';
h+='<h3 class="font-bold text-lg mb-3"><i class="fas fa-bolt mr-2"></i>Chamados em Andamento</h3>';
for(var i=0;i<ativos.length;i++){
var c=ativos[i];
h+='<div class="bg-white/20 rounded-xl p-3 mb-2">';
h+='<p class="text-sm font-bold">'+c.proto+" - "+c.tipo+"</p>";
h+='<p class="text-xs opacity-90 mt-1">'+c.desc+"</p>";
h+="</div>";
}
h+="</div>";
}
var solicitacoes=D.solicitacoes?D.solicitacoes.filter(function(s){return s.status==="pendente"}):[];
if((U.p==="g"||U.p==="f")&&solicitacoes.length){
h+='<div class="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl p-5 text-white mb-6 shadow-lg">';
h+='<h3 class="font-bold text-lg mb-3"><i class="fas fa-inbox mr-2"></i>Solicitacoes Pendentes ('+solicitacoes.length+')</h3>';
for(var i=0;i<solicitacoes.length;i++){
var s=solicitacoes[i];
h+='<div class="bg-white/20 rounded-xl p-3 mb-2">';
h+='<p class="text-sm font-bold">Apto '+s.apto+' - '+s.tipo+'</p>';
h+='<p class="text-xs opacity-90 mt-1">'+s.desc+'</p>';
h+='<p class="text-xs opacity-75 mt-1">'+s.data+" "+s.hora+'</p>';
h+='<div class="flex gap-2 mt-2">';
h+='<button data-aprovar="'+s.id+'" class="bg-white text-orange-700 px-3 py-1 rounded-lg text-xs font-bold">Aprovar</button>';
h+='<button data-recusar="'+s.id+'" class="bg-white/50 text-white px-3 py-1 rounded-lg text-xs font-bold">Recusar</button>';
h+='</div></div>';
}
h+="</div>";
}
var solicitacoesMorador=D.solicitacoes?D.solicitacoes.filter(function(s){return s.apto===U.apto&&s.criadoPor==="Morador"}):[];
if(U.p==="m"&&solicitacoesMorador.length){
h+='<div class="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl p-5 text-white mb-6 shadow-lg">';
h+='<h3 class="font-bold text-lg mb-3"><i class="fas fa-clock mr-2"></i>Minhas Solicitacoes</h3>';
for(var i=0;i<solicitacoesMorador.length;i++){
var s=solicitacoesMorador[i];
var stCor=s.status==="aprovada"?"bg-green-600":(s.status==="recusada"?"bg-red-600":"bg-yellow-600");
var stTxt=s.status==="aprovada"?"APROVADA":(s.status==="recusada"?"RECUSADA":"AGUARDANDO");
h+='<div class="bg-white/20 rounded-xl p-3 mb-2">';
h+='<p class="text-sm font-bold">'+s.tipo+' <span class="text-[10px] px-2 py-1 rounded-full '+stCor+' ml-2">'+stTxt+'</span></p>';
h+='<p class="text-xs opacity-90 mt-1">'+s.desc+'</p>';
if(s.justificativa)h+='<p class="text-xs opacity-90 mt-1"><b>Resposta:</b> '+s.justificativa+'</p>';
h+="</div>";
}
h+="</div>";
}
h+='<div class="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-5 text-white mb-6 shadow-lg">';
h+='<div class="flex justify-between items-center mb-3">';
h+='<h3 class="font-bold text-lg"><i class="fas fa-bullhorn mr-2"></i>Mural de Avisos</h3>';
if(U.p==="g"||U.p==="f")h+='<button id="bNM" class="text-xs bg-white text-purple-700 px-3 py-1 rounded-lg font-bold">Novo</button>';
h+="</div>";
if(!D.mural.length)h+='<p class="text-sm opacity-80">Nenhum aviso.</p>';
for(var i=D.mural.length-1;i>=Math.max(0,D.mural.length-5);i--){
var m=D.mural[i];
h+='<div class="bg-white/20 rounded-xl p-3 mb-2 relative">';
h+='<p class="text-sm font-semibold pr-16">'+m.txt+"</p>";
h+='<p class="text-xs opacity-70 mt-1">'+m.autor+" - "+m.data+" "+m.hora+"</p>";
if(U.p==="g"||U.p==="f"){
h+='<div class="absolute top-2 right-2 flex gap-1">';
h+='<button data-editm="'+m.id+'" class="w-7 h-7 bg-white/30 rounded-lg"><i class="fas fa-pen text-xs"></i></button>';
h+='<button data-delm="'+m.id+'" class="w-7 h-7 bg-white/30 rounded-lg"><i class="fas fa-trash text-xs"></i></button>';
h+="</div>";
}
h+="</div>";
}
h+="</div>";
h+='<div class="flex justify-between items-center mb-3">';
h+='<h3 class="font-bold text-gray-800"><i class="fas fa-bell mr-2 text-yellow-500"></i>Comunicados</h3>';
if(U.p==="g")h+='<button id="bNC" class="text-xs bg-yellow-500 text-white px-3 py-1 rounded-lg font-bold">Novo</button>';
h+="</div>";
h+='<div class="bg-white rounded-2xl shadow-sm divide-y">';
if(!D.com.length)h+='<p class="p-4 text-sm text-gray-400">Nenhum.</p>';
for(var i=0;i<D.com.length;i++){
var c=D.com[i];
h+='<div class="p-4"><p class="font-bold text-sm">'+c.tit+"</p>";
h+='<p class="text-xs text-gray-500 mb-2">'+c.txt+"</p>";
if(c.resp)h+='<div class="bg-green-50 p-2 rounded-lg text-xs text-green-800"><b>Resposta:</b> '+c.resp+"</div>";
h+="</div>";
}
h+="</div>";
if(U.p==="m"){
h+='<div class="bg-gradient-to-r from-teal-500 to-cyan-500 rounded-3xl p-5 text-white mb-6 shadow-lg mt-6">';
h+='<h3 class="font-bold text-lg mb-3"><i class="fas fa-robot mr-2"></i>Como posso ajudar?</h3>';
h+='<div class="grid grid-cols-2 gap-3">';
h+='<button data-bot="rs" class="bg-white/20 rounded-xl p-3 text-center"><i class="fas fa-calendar-alt text-2xl mb-1"></i><p class="text-xs font-semibold">Reservar Area</p></button>';
h+='<button data-bot="ch" class="bg-white/20 rounded-xl p-3 text-center"><i class="fas fa-ticket-alt text-2xl mb-1"></i><p class="text-xs font-semibold">Solicitar Chamado</p></button>';
h+='<button data-bot="msg" class="bg-white/20 rounded-xl p-3 text-center"><i class="fas fa-envelope text-2xl mb-1"></i><p class="text-xs font-semibold">Mensagem</p></button>';
h+='<button data-bot="chat" class="bg-white/20 rounded-xl p-3 text-center"><i class="fas fa-comments text-2xl mb-1"></i><p class="text-xs font-semibold">Falar c/ Portaria</p></button>';
h+="</div></div>";
}
setTimeout(function(){
var bNM=document.getElementById("bNM");
if(bNM)bNM.addEventListener("click",function(){fMural(null)});
var bNC=document.getElementById("bNC");
if(bNC)bNC.addEventListener("click",fCom);
var eds=document.querySelectorAll("[data-editm]");
for(var j=0;j<eds.length;j++){eds[j].addEventListener("click",function(){fMural(parseInt(this.getAttribute("data-editm")))})}
var dels=document.querySelectorAll("[data-delm]");
for(var j=0;j<dels.length;j++){dels[j].addEventListener("click",function(){
if(confirm("Excluir?")){var id=parseInt(this.getAttribute("data-delm"));D.mural=D.mural.filter(function(x){return x.id!==id});sv();toast("Excluido");ir("ini")}
})}
var aprovs=document.querySelectorAll("[data-aprovar]");
for(var j=0;j<aprovs.length;j++){aprovs[j].addEventListener("click",function(){
var id=parseInt(this.getAttribute("data-aprovar"));
var s=D.solicitacoes.filter(function(x){return x.id===id})[0];
if(s){
var justificativa=prompt("Justificativa da aprovacao (opcional):")||"";
s.status="aprovada";s.justificativa=justificativa;
var proto="CH-"+("00"+(D.chamados.length+1)).slice(-3);
D.chamados.push({id:Date.now(),proto:proto,tipo:s.tipo,desc:s.desc+" (Solicitado por Apto "+s.apto+")",contato:"-",protocoloComp:"",previsao:"",status:"aberto",criadoPor:"Portaria",criadoEm:hj()+" "+ag(),resolucao:"",resolvidoEm:""});
sv();toast("Aprovada! Chamado "+proto+" aberto.");ir("ini");
}
})}
var recuss=document.querySelectorAll("[data-recusar]");
for(var j=0;j<recuss.length;j++){recuss[j].addEventListener("click",function(){
var id=parseInt(this.getAttribute("data-recusar"));
var s=D.solicitacoes.filter(function(x){return x.id===id})[0];
if(s){
var justificativa=prompt("Justificativa da recusa (obrigatoria):");
if(!justificativa){toast("Informe a justificativa");return}
s.status="recusada";s.justificativa=justificativa;
sv();toast("Recusada.");ir("ini");
}
})}
var bots=document.querySelectorAll("[data-bot]");
for(var j=0;j<bots.length;j++){bots[j].addEventListener("click",function(){
var op=this.getAttribute("data-bot");
if(op==="rs")ir("rs");
else if(op==="ch")fSolicitarChamado();
else if(op==="msg")fMsgPortaria();
else if(op==="chat"){
D.msgs.push({id:Date.now(),apto:"func_portaria",txt:"Ola, gostaria de falar com a portaria.",hora:ag(),data:hj(),de:"Morador (Apto "+U.apto+")",lido:false});
sv();toast("Mensagem enviada a portaria!");ir("msg");
}
})}
},0);
return h;
}

function rMeuCC(){
var f=D.func.filter(function(x){return x.id===U.id})[0];
if(!f)return '<p class="text-center text-gray-500 py-10">Perfil nao encontrado.</p>';
var hm=horasMes(f.id);
var diasTrab=0;
for(var i=0;i<7;i++)if(f.esc[i].d!=="Folga")diasTrab++;
var estMes=diasTrab*4.3;
var horasEff=hm>0?hm/60:estMes*8;
var vHora=f.sal/220;
var fts=D.faltas.filter(function(a){return a.fid===f.id&&a.data.indexOf(mesAtual())!==-1});
var diasFalta=0;
for(var i=0;i<fts.length;i++)diasFalta+=fts[i].dias||1;
var descFalta=diasFalta*(f.sal/30);
var he=Math.max(0,horasEff-8*estMes);
var vHE=he*vHora*1.5;
var inss=f.sal*0.09;
var vt=f.vt?f.sal*0.06:0;
var liq=f.sal+vHE-inss-vt-descFalta;
var adiant=f.adiant?liq*0.4:0;
var saldo=liq-adiant;
var h='<div class="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white mb-6">';
h+='<p class="text-blue-100 text-sm">Meu Contracheque</p>';
h+='<p class="text-xl font-bold mt-2">'+mesAtual()+'</p>';
h+='</div>';
h+='<div class="bg-white rounded-2xl shadow-sm p-5 mb-4">';
h+='<div class="text-center border-b pb-3 mb-3">';
h+='<p class="font-bold text-lg">'+D.cfg.nome+'</p>';
h+='<p class="text-xs text-gray-500">Contracheque - '+mesAtual()+"</p></div>";
h+='<div class="grid grid-cols-2 gap-2 text-xs mb-4">';
h+='<p><b>Func:</b> '+f.nome+"</p>";
h+='<p><b>Matr:</b> '+(f.mat||f.login)+"</p>";
h+='<p><b>Cargo:</b> '+f.cargo+"</p>";
h+='<p><b>CPF:</b> '+f.cpf+"</p></div>";
h+='<p class="font-bold text-sm mb-1 text-green-700">PROVENTOS</p>';
h+='<div class="text-sm space-y-1 mb-3">';
h+='<div class="flex justify-between"><span>Salario Base</span><span>'+money(f.sal)+"</span></div>";
h+='<div class="flex justify-between"><span>Horas ('+fmtH(Math.round(horasEff*60))+")</span><span>-</span></div>";
if(he>0)h+='<div class="flex justify-between"><span>HE ('+he.toFixed(1)+"h)</span><span>"+money(vHE)+"</span></div>";
h+='<div class="flex justify-between font-bold border-t pt-1"><span>Total</span><span>'+money(f.sal+vHE)+"</span></div></div>";
h+='<p class="font-bold text-sm mb-1 text-red-700">DESCONTOS</p>';
h+='<div class="text-sm space-y-1 mb-3">';
h+='<div class="flex justify-between"><span>INSS (9%)</span><span>- '+money(inss)+"</span></div>";
if(f.vt)h+='<div class="flex justify-between"><span>VT (6%)</span><span>- '+money(vt)+"</span></div>";
if(diasFalta>0)h+='<div class="flex justify-between text-red-600"><span>Faltas ('+diasFalta+"d)</span><span>- "+money(descFalta)+"</span></div>";
h+='<div class="flex justify-between font-bold border-t pt-1"><span>Total</span><span>- '+money(inss+vt+descFalta)+"</span></div></div>";
h+='<div class="bg-gray-100 rounded-xl p-3 flex justify-between font-bold text-lg"><span>Liquido</span><span>'+money(liq)+"</span></div>";
if(f.adiant){
h+='<div class="mt-2 text-sm">';
h+='<div class="flex justify-between"><span>Adiant. 15 (40%)</span><span>'+money(adiant)+"</span></div>";
h+='<div class="flex justify-between font-bold text-green-700 border-t pt-1 mt-1"><span>Saldo</span><span>'+money(saldo)+"</span></div></div>";
}
h+="</div>";

var ates=D.atestados.filter(function(a){return a.fid===f.id});
var ftsAll=D.faltas.filter(function(a){return a.fid===f.id});
var pts=D.pto.filter(function(x){return x.fid===f.id});

h+='<div class="bg-white rounded-2xl shadow-sm p-5 mb-4">';
h+='<h3 class="font-bold text-gray-800 mb-3"><i class="fas fa-history mr-2"></i>Meu Historico</h3>';

h+='<div class="mb-4">';
h+='<p class="text-sm font-bold text-green-700 mb-2"><i class="fas fa-notes-medical mr-1"></i>Atestados ('+ates.length+')</p>';
if(!ates.length)h+='<p class="text-xs text-gray-400">Nenhum atestado registrado.</p>';
for(var i=ates.length-1;i>=0;i--){
h+='<div class="bg-green-50 p-2 rounded-lg mb-1">';
h+='<p class="text-xs"><b>'+ates[i].data+'</b> - '+ates[i].tipo+' ('+ates[i].dias+' dia(s))</p>';
if(ates[i].obs)h+='<p class="text-[10px] text-gray-600 mt-1">'+ates[i].obs+'</p>';
if(ates[i].anexo){
h+='<p class="text-[10px] text-blue-600 mt-1"><i class="fas fa-paperclip mr-1"></i><a href="'+ates[i].anexo+'" target="_blank" class="underline">Ver documento anexado</a></p>';
}
h+='</div>';
}
h+='</div>';

h+='<div class="mb-4">';
h+='<p class="text-sm font-bold text-red-700 mb-2"><i class="fas fa-user-slash mr-1"></i>Faltas ('+ftsAll.length+')</p>';
if(!ftsAll.length)h+='<p class="text-xs text-gray-400">Nenhuma falta registrada.</p>';
for(var i=ftsAll.length-1;i>=0;i--){
h+='<div class="bg-red-50 p-2 rounded-lg mb-1">';
h+='<p class="text-xs"><b>'+ftsAll[i].data+'</b> - '+ftsAll[i].tipo+' ('+ftsAll[i].dias+' dia(s))</p>';
h+='</div>';
}
h+='</div>';

h+='<div>';
h+='<p class="text-sm font-bold text-blue-700 mb-2"><i class="fas fa-clock mr-1"></i>Registros de Ponto ('+pts.length+')</p>';
if(!pts.length)h+='<p class="text-xs text-gray-400">Nenhum registro.</p>';
var ptsRecentes=pts.slice(-10).reverse();
for(var i=0;i<ptsRecentes.length;i++){
var p=ptsRecentes[i];
h+='<div class="bg-blue-50 p-2 rounded-lg mb-1">';
h+='<p class="text-xs"><b>'+p.d+'</b> - '+fmtH(calcHoras(p))+'</p>';
h+='<p class="text-[10px] text-gray-600">Entrada: '+(p.en||'-')+' | Alm.S: '+(p.as||'-')+' | Alm.V: '+(p.av||'-')+' | Saida: '+(p.sa||'-')+'</p>';
h+='</div>';
}
h+='</div></div>';

h+='<button id="bImp" class="w-full bg-gray-800 text-white py-4 rounded-xl font-bold mb-3"><i class="fas fa-print mr-2"></i>Imprimir</button>';
h+='<button id="bVol" class="w-full bg-gray-200 text-gray-700 py-4 rounded-xl font-bold">Voltar</button>';
return h;
}

function fSolicitarChamado(){
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">Solicitar Abertura de Chamado</h2>'+
'<p class="text-sm text-gray-500 mb-4">Sua solicitacao sera enviada a portaria, que abrira o chamado oficial.</p>'+
'<div class="space-y-3">'+
'<select id="sTipo" class="w-full px-4 py-3 bg-white border rounded-xl">'+
"<option>Queda de Energia</option><option>Queda de Agua</option><option>Elevador com problema</option><option>Portao/Interfone</option><option>Vazamento</option><option>Outro</option>"+
"</select>"+
'<textarea id="sDesc" rows="4" placeholder="Descreva o problema..." class="w-full px-4 py-3 bg-white border rounded-xl"></textarea>'+
'<button id="bEnvSol" class="w-full bg-teal-600 text-white py-4 rounded-xl font-bold">Enviar Solicitacao</button>'+
'<button id="bVoltSol" class="w-full text-gray-500 py-2">Cancelar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("bEnvSol").addEventListener("click",function(){
var tipo=document.getElementById("sTipo").value;
var desc=document.getElementById("sDesc").value.trim();
if(!desc){toast("Descreva o problema");return}
if(!D.solicitacoes)D.solicitacoes=[];
D.solicitacoes.push({id:Date.now(),tipo:tipo,desc:desc,apto:U.apto,nome:U.n,status:"pendente",data:hj(),hora:ag(),criadoPor:"Morador"});
sv();toast("Solicitacao enviada a portaria!");ir("ini");
});
document.getElementById("bVoltSol").addEventListener("click",function(){ir("ini")});
},0);
}

function fMsgPortaria(){
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">Mensagem para Portaria</h2>'+
'<div class="space-y-3">'+
'<textarea id="msgP" rows="5" placeholder="Ex: Receberei uma entrega amanha as 14h..." class="w-full px-4 py-3 bg-white border rounded-xl"></textarea>'+
'<button id="bEnvMsg" class="w-full bg-teal-600 text-white py-4 rounded-xl font-bold">Enviar</button>'+
'<button id="bVoltMsg" class="w-full text-gray-500 py-2">Voltar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("bEnvMsg").addEventListener("click",function(){
var t=document.getElementById("msgP").value.trim();
if(!t){toast("Escreva");return}
D.msgs.push({id:Date.now(),apto:"func_portaria",txt:t,hora:ag(),data:hj(),de:"Morador (Apto "+U.apto+")",lido:false});
sv();toast("Enviada!");ir("ini");
});
document.getElementById("bVoltMsg").addEventListener("click",function(){ir("ini")});
},0);
}

function fMural(id){
var m=id?D.mural.filter(function(x){return x.id===id})[0]:null;
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">'+(m?"Editar":"Novo")+" Aviso</h2>"+
'<div class="space-y-3">'+
'<textarea id="mT" rows="5" class="w-full px-4 py-3 bg-white border rounded-xl">'+(m?m.txt:"")+"</textarea>"+
'<button id="bSM" class="w-full bg-purple-600 text-white py-4 rounded-xl font-bold">'+(m?"Salvar":"Publicar")+"</button>"+
'<button id="bVM" class="w-full text-gray-500 py-2">Cancelar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("bSM").addEventListener("click",function(){
var t=document.getElementById("mT").value.trim();
if(!t){toast("Escreva");return}
if(m){m.txt=t}else{D.mural.push({id:Date.now(),txt:t,autor:U.n,hora:ag(),data:hj()})}
sv();toast("Ok!");ir("ini");
});
document.getElementById("bVM").addEventListener("click",function(){ir("ini")});
},0);
}

function fCom(){
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">Novo Comunicado</h2>'+
'<div class="space-y-3">'+
'<input id="cT" placeholder="Titulo" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<textarea id="cX" rows="5" placeholder="Texto..." class="w-full px-4 py-3 bg-white border rounded-xl"></textarea>'+
'<button id="bSC" class="w-full bg-yellow-500 text-white py-4 rounded-xl font-bold">Publicar</button>'+
'<button id="bVC" class="w-full text-gray-500 py-2">Cancelar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("bSC").addEventListener("click",function(){
var ti=document.getElementById("cT").value.trim();
var tx=document.getElementById("cX").value.trim();
if(!ti||!tx){toast("Preencha");return}
D.com.push({id:Date.now(),tit:ti,txt:tx,data:hj(),resp:""});
sv();toast("Publicado!");ir("ini");
});
document.getElementById("bVC").addEventListener("click",function(){ir("ini")});
},0);
}

function rEq(){
var h='<button id="bNF" class="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold mb-6"><i class="fas fa-user-plus mr-2"></i>Cadastrar</button>';
for(var i=0;i<D.func.length;i++){
var f=D.func[i];
var stCor=f.status==="ativo"?"bg-green-100 text-green-700":(f.status==="ferias"?"bg-blue-100 text-blue-700":"bg-yellow-100 text-yellow-700");
var stLbl=f.status==="ativo"?"Ativo":(f.status==="ferias"?"Ferias":"Pausado");
h+='<div class="bg-white p-4 rounded-2xl shadow-sm mb-3">';
h+='<div class="flex justify-between items-start"><div>';
h+='<p class="font-bold text-gray-800">'+f.nome+"</p>";
h+='<p class="text-xs text-gray-500">'+f.cargo+" - "+f.login+"</p>";
h+='<span class="text-[10px] px-2 py-1 rounded-full font-bold '+stCor+' mt-1 inline-block">'+stLbl+"</span>";
h+="</div><div class=\"flex gap-2\">";
h+='<button data-ed="'+f.id+'" class="text-blue-600"><i class="fas fa-pen"></i></button>';
h+='<button data-status="'+f.id+'" class="text-orange-600"><i class="fas fa-pause"></i></button>';
h+='<button data-rst="'+f.id+'" class="text-purple-600"><i class="fas fa-redo"></i></button>';
h+='<button data-chatf="'+f.id+'" class="text-green-600"><i class="fas fa-comment"></i></button>';
h+="</div></div>";
h+='<div class="flex justify-between items-center mt-3 pt-3 border-t">';
h+='<span class="text-xs text-gray-500">'+money(f.sal)+"</span>";
h+='<span class="text-xs text-gray-400">'+f.esc[ds()].d+"</span></div></div>";
}
setTimeout(function(){
document.getElementById("bNF").addEventListener("click",function(){fForm(null)});
var bs=document.querySelectorAll("[data-ed]");
for(var j=0;j<bs.length;j++){bs[j].addEventListener("click",function(){fForm(parseInt(this.getAttribute("data-ed")))})}
var sts=document.querySelectorAll("[data-status]");
for(var j=0;j<sts.length;j++){sts[j].addEventListener("click",function(){altStatus(parseInt(this.getAttribute("data-status")))})}
var rsts=document.querySelectorAll("[data-rst]");
for(var j=0;j<rsts.length;j++){rsts[j].addEventListener("click",function(){resetSenha(parseInt(this.getAttribute("data-rst")))})}
var cs=document.querySelectorAll("[data-chatf]");
for(var j=0;j<cs.length;j++){cs[j].addEventListener("click",function(){chat("func_"+this.getAttribute("data-chatf"))})}
},0);
return h;
}

function altStatus(fid){
var f=D.func.filter(function(x){return x.id===fid})[0];
var opts=["ativo","pausado","ferias"];
var atual=opts.indexOf(f.status);
f.status=opts[(atual+1)%3];
sv();toast("Status: "+f.status);ir("eq");
}

function resetSenha(fid){
var f=D.func.filter(function(x){return x.id===fid})[0];
f.senha="123456";f.redefSenha=true;
sv();toast("Senha resetada p/ 123456");ir("eq");
}

function fForm(id){
var f=id?D.func.filter(function(x){return x.id===id})[0]:null;
var dias=["Domingo","Segunda","Terca","Quarta","Quinta","Sexta","Sabado"];
var eh="";
for(var i=0;i<7;i++){
var sl=f?f.esc[i].d:"Dia";
var hl=f?f.esc[i].h:"07:00-15:00";
eh+='<div class="mb-3"><p class="text-xs font-semibold mb-1">'+dias[i]+"</p>";
eh+='<div class="flex gap-2">';
eh+='<select id="ed'+i+'" class="flex-1 px-3 py-2 bg-gray-50 border rounded-lg">';
eh+='<option '+(sl==="Dia"?"selected":"")+">Dia</option>";
eh+='<option '+(sl==="Noite"?"selected":"")+">Noite</option>";
eh+='<option '+(sl==="Folga"?"selected":"")+">Folga</option>";
eh+="</select>";
eh+='<input id="eh'+i+'" placeholder="07:00-15:00" value="'+hl+'" class="flex-1 px-3 py-2 bg-gray-50 border rounded-lg">';
eh+="</div></div>";
}
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">'+(f?"Editar":"Cadastrar")+"</h2>"+
'<div class="space-y-3">'+
'<input id="fN" placeholder="Nome" value="'+(f?f.nome:"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<div class="grid grid-cols-2 gap-3">'+
'<input id="fC" placeholder="CPF" value="'+(f?f.cpf:"")+'" class="px-4 py-3 bg-white border rounded-xl">'+
'<input id="fM" placeholder="Matricula" value="'+(f?f.login:"FUNC-000")+'" class="px-4 py-3 bg-white border rounded-xl">'+
"</div>"+
'<input id="fG" placeholder="Cargo" value="'+(f?f.cargo:"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="fE" type="email" placeholder="E-mail" value="'+(f?f.email:"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="fS" type="number" step="0.01" placeholder="Salario" value="'+(f?f.sal:"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<div class="flex gap-4">'+
'<label class="flex items-center gap-2 text-sm"><input type="checkbox" id="fVt" '+(f&&f.vt?"checked":"")+' class="w-5 h-5">VT (6%)</label>'+
'<label class="flex items-center gap-2 text-sm"><input type="checkbox" id="fAd" '+(f&&f.adiant?"checked":"")+' class="w-5 h-5">Adiant. 15</label>'+
"</div>"+
'<div class="bg-yellow-50 p-3 rounded-xl">'+
'<p class="text-xs font-bold text-yellow-800 mb-2">Acesso</p>'+
'<div class="grid grid-cols-2 gap-3">'+
'<input id="fL" placeholder="Login" value="'+(f?f.login:"")+'" class="px-4 py-3 bg-white border rounded-xl">'+
'<input id="fP" placeholder="Senha" value="'+(f?f.senha:"123456")+'" class="px-4 py-3 bg-white border rounded-xl">'+
"</div>"+
'<label class="flex items-center gap-2 text-xs mt-2"><input type="checkbox" id="fRd" '+(f&&f.redefSenha?"checked":"true")+' class="w-4 h-4">Trocar senha no 1o login</label>'+
"</div>"+
'<p class="font-bold text-sm mt-4">Escala</p>'+eh+
'<button id="bSF" class="w-full bg-blue-600 text-white py-4 rounded-xl font-bold mt-4">Salvar</button>'+
'<button id="bVF" class="w-full text-gray-500 py-2">Voltar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("bSF").addEventListener("click",function(){sFunc(id)});
document.getElementById("bVF").addEventListener("click",function(){ir("eq")});
},0);
}

function sFunc(id){
var n=document.getElementById("fN").value.trim();
var c=document.getElementById("fC").value.trim();
var m=document.getElementById("fM").value.trim();
var g=document.getElementById("fG").value.trim();
var e=document.getElementById("fE").value.trim();
var s=parseFloat(document.getElementById("fS").value)||0;
var vt=document.getElementById("fVt").checked;
var ad=document.getElementById("fAd").checked;
var l=document.getElementById("fL").value.trim().toLowerCase();
var p=document.getElementById("fP").value;
var rd=document.getElementById("fRd").checked;
if(!n||!g||!l||!p){toast("Preencha");return}
var st=id?D.func.filter(function(x){return x.id===id})[0].status:"ativo";
var em=id?D.func.filter(function(x){return x.id===id})[0].email:e;
var e2=[];
for(var i=0;i<7;i++)e2.push({d:document.getElementById("ed"+i).value,h:document.getElementById("eh"+i).value});
if(id){
var f=D.func.filter(function(x){return x.id===id})[0];
f.nome=n;f.cpf=c;f.mat=m;f.cargo=g;f.email=em;f.sal=s;f.vt=vt;f.adiant=ad;f.login=l;f.senha=p;f.redefSenha=rd;f.esc=e2;
}else{
var ni=1;
for(var k=0;k<D.func.length;k++)if(D.func[k].id>=ni)ni=D.func[k].id+1;
D.func.push({id:ni,nome:n,cpf:c,mat:m,cargo:g,email:em,sal:s,vt:vt,adiant:ad,login:l,senha:p,redefSenha:rd,status:"ativo",esc:e2});
}
sv();toast("Salvo!");ir("eq");
}

function rCf(){
var c=D.cfg;
var h='<div class="bg-white p-5 rounded-2xl shadow-sm mb-4">';
h+='<p class="font-bold text-gray-800 mb-3 text-sm">Identidade</p>';
h+='<input id="cN" value="'+c.nome+'" class="w-full px-4 py-3 bg-gray-50 border rounded-xl"></div>';
h+='<div class="bg-white p-5 rounded-2xl shadow-sm mb-4">';
h+='<p class="font-bold text-gray-800 mb-3 text-sm">Estrutura</p>';
h+='<label class="text-xs text-gray-500">Apartamentos</label>';
h+='<input id="cA" type="number" value="'+c.apt+'" class="w-full px-4 py-3 bg-gray-50 border rounded-xl mb-3">';
h+='<label class="text-xs text-gray-500">Total de Vagas</label>';
h+='<input id="cV" type="number" value="'+c.vag+'" class="w-full px-4 py-3 bg-gray-50 border rounded-xl mb-3">';
h+='<label class="text-xs text-gray-500">Vagas de Visita</label>';
h+='<input id="cVi" type="number" value="'+c.vis+'" class="w-full px-4 py-3 bg-gray-50 border rounded-xl"></div>';
h+='<button id="bSCf" class="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold mb-4">Salvar</button>';
h+='<div class="bg-white p-5 rounded-2xl shadow-sm mb-4">';
h+='<p class="font-bold text-gray-800 text-sm mb-3">Personalizar Vagas</p>';
h+='<p class="text-xs text-gray-500 mb-3">Renomeie cada vaga (ex: Apto 203 Bloco A)</p>';
h+='<div class="space-y-2 max-h-64 overflow-y-auto">';
for(var i=0;i<D.vag.length;i++){
var v=D.vag[i];
h+='<div class="flex gap-2 items-center">';
h+='<input data-vagnome="'+v.id+'" value="'+v.nome+'" class="flex-1 px-3 py-2 bg-gray-50 border rounded-lg text-sm">';
h+='<span class="text-xs text-gray-400 w-12">'+v.num+"</span></div>";
}
h+="</div>";
h+='<button id="bSalvaNomes" class="w-full bg-green-600 text-white py-3 rounded-xl font-bold mt-3">Salvar Nomes</button></div>';
h+='<div class="bg-white p-5 rounded-2xl shadow-sm">';
h+='<div class="flex justify-between items-center mb-3">';
h+='<p class="font-bold text-gray-800 text-sm">Moradores com App</p>';
h+='<button id="bAddMor" class="text-xs bg-blue-500 text-white px-3 py-1 rounded-lg font-bold">Cadastrar</button></div>';
h+='<div class="space-y-2 max-h-64 overflow-y-auto">';
var online=0;
for(var i=0;i<D.moradores.length;i++){
var m=D.moradores[i];var on=isOnline(m);if(on)online++;
var stCor=m.status==="ativo"?"bg-green-500":(m.status==="ferias"?"bg-blue-500":"bg-yellow-500");
h+='<div class="flex justify-between items-center p-2 bg-gray-50 rounded-lg">';
h+='<div class="flex items-center gap-2"><div class="w-2 h-2 rounded-full '+stCor+'"></div>';
h+='<p class="text-sm font-semibold">Apto '+m.apto+"</p>";
h+='<p class="text-xs text-gray-500">'+m.nome+"</p></div>";
h+='<div class="flex gap-1">';
h+='<button data-mor="'+m.apto+'" class="text-xs text-blue-600"><i class="fas fa-pen"></i></button>';
h+='<button data-mord="'+m.apto+'" class="text-xs text-red-600"><i class="fas fa-trash"></i></button>';
h+="</div></div>";
}
h+="</div>";
h+='<p class="text-xs text-gray-500 mt-3">'+online+" online agora</p></div>";
document.getElementById("c").innerHTML=h;
setTimeout(function(){
document.getElementById("bSCf").addEventListener("click",sCf);
document.getElementById("bAddMor").addEventListener("click",function(){formMor(null)});
var eds=document.querySelectorAll("[data-mor]");
for(var j=0;j<eds.length;j++){eds[j].addEventListener("click",function(){formMor(this.getAttribute("data-mor"))})}
var dels=document.querySelectorAll("[data-mord]");
for(var j=0;j<dels.length;j++){dels[j].addEventListener("click",function(){
if(confirm("Remover?")){var ap=this.getAttribute("data-mord");D.moradores=D.moradores.filter(function(m){return m.apto!==ap});sv();toast("Removido");ir("cf")}
})}
document.getElementById("bSalvaNomes").addEventListener("click",function(){
var inputs=document.querySelectorAll("[data-vagnome]");
for(var i=0;i<inputs.length;i++){
var id=parseInt(inputs[i].getAttribute("data-vagnome"));
var v=D.vag.filter(function(x){return x.id===id})[0];
if(v)v.nome=inputs[i].value.trim()||v.num;
}
sv();toast("Nomes salvos!");
});
},0);
return h;
}

function sCf(){
D.cfg.nome=document.getElementById("cN").value;
D.cfg.apt=parseInt(document.getElementById("cA").value)||0;
D.cfg.vag=parseInt(document.getElementById("cV").value)||0;
D.cfg.vis=parseInt(document.getElementById("cVi").value)||0;
gv();gMor();sv();
document.getElementById("sub").textContent=D.cfg.nome;
toast("Salvo!");ir("ini");
}

function formMor(apto){
var m=apto?D.moradores.filter(function(x){return x.apto===apto})[0]:null;
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">'+(m?"Editar":"Cadastrar")+" Morador</h2>"+
'<div class="space-y-3">'+
'<input id="mA" placeholder="Apartamento" value="'+(m?m.apto:"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="mN" placeholder="Nome" value="'+(m?m.nome:"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="mE" type="email" placeholder="E-mail" value="'+(m?m.email:"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="mS" placeholder="Senha" value="'+(m?m.senha:"123456")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<label class="flex items-center gap-2 text-sm"><input type="checkbox" id="mRd" '+(m&&m.redefSenha?"checked":"true")+' class="w-5 h-5">Trocar senha no 1o acesso</label>'+
'<label class="flex items-center gap-2 text-sm"><input type="checkbox" id="mApp" '+(m&&m.app?"checked":"")+' class="w-5 h-5">Tem o app instalado</label>'+
'<select id="mSt" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<option value="ativo" '+(m&&m.status==="ativo"?"selected":"")+">Ativo</option>"+
'<option value="pausado" '+(m&&m.status==="pausado"?"selected":"")+">Pausado</option>"+
'<option value="ferias" '+(m&&m.status==="ferias"?"selected":"")+">Ferias/Afastado</option>"+
"</select>"+
'<button id="bSMor" class="w-full bg-blue-600 text-white py-4 rounded-xl font-bold">Salvar</button>'+
'<button id="bVMor" class="w-full text-gray-500 py-2">Voltar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("bSMor").addEventListener("click",function(){
var a=document.getElementById("mA").value.trim();
var n=document.getElementById("mN").value.trim();
var e=document.getElementById("mE").value.trim();
var s=document.getElementById("mS").value;
var rd=document.getElementById("mRd").checked;
var ap=document.getElementById("mApp").checked;
var st=document.getElementById("mSt").value;
if(!a||!n){toast("Preencha");return}
if(m){m.apto=a;m.nome=n;m.email=e;m.senha=s;m.redefSenha=rd;m.app=ap;m.status=st}
else{D.moradores.push({apto:a,nome:n,email:e,senha:s,redefSenha:rd,app:ap,status:"ativo",ultimaAtiv:0,naoPerturbe:false})}
sv();toast("Salvo!");ir("cf");
});
document.getElementById("bVMor").addEventListener("click",function(){ir("cf")});
},0);
}

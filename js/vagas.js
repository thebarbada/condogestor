function rVgMorador(){
var h='<div class="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl p-5 text-white mb-6 shadow-lg">';
h+='<h3 class="font-bold text-lg mb-2"><i class="fas fa-info-circle mr-2"></i>Mapa de Vagas</h3>';
h+='<p class="text-sm opacity-90">Visualizacao em tempo real. Para alterar, fale com a portaria.</p>';
h+='</div>';
h+='<div class="flex gap-2 mb-4 overflow-x-auto pb-2">';
h+='<span class="flex items-center text-xs bg-white px-3 py-2 rounded-full shadow-sm whitespace-nowrap"><span class="w-3 h-3 bg-green-500 rounded-full mr-2"></span>Livre</span>';
h+='<span class="flex items-center text-xs bg-white px-3 py-2 rounded-full shadow-sm whitespace-nowrap"><span class="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Morador</span>';
h+='<span class="flex items-center text-xs bg-white px-3 py-2 rounded-full shadow-sm whitespace-nowrap"><span class="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>Visitante</span>';
h+="</div>";
h+='<div class="grid grid-cols-3 gap-3">';
for(var i=0;i<D.vag.length;i++){
var v=D.vag[i];
var co=v.st==="livre"?"bg-green-500":(v.st==="morador"?"bg-blue-500":"bg-yellow-500");
h+='<div class="bg-white p-4 rounded-2xl shadow-sm text-center relative overflow-hidden">';
h+='<div class="absolute top-0 left-0 right-0 h-1 '+co+'"></div>';
h+='<p class="text-lg font-bold mt-1">'+v.nome+"</p>";
h+='<p class="text-[10px] text-gray-500 mt-2 uppercase font-semibold">'+v.st+"</p>";
if(v.res)h+='<p class="text-[9px] text-blue-600 mt-1">'+v.res+"</p>";
h+="</div>";
}
h+="</div>";
var livres=D.vag.filter(function(v){return v.st==="livre"}).length;
var ocup=D.vag.filter(function(v){return v.st!=="livre"}).length;
h+='<div class="bg-white rounded-2xl shadow-sm p-4 mt-6">';
h+='<h3 class="font-bold text-gray-800 mb-3">Resumo</h3>';
h+='<div class="grid grid-cols-3 gap-3 text-center">';
h+='<div><p class="text-2xl font-bold text-green-600">'+livres+"</p><p class=\"text-xs text-gray-500\">Livres</p></div>";
h+='<div><p class="text-2xl font-bold text-blue-600">'+ocup+"</p><p class=\"text-xs text-gray-500\">Ocupadas</p></div>";
h+='<div><p class="text-2xl font-bold text-gray-600">'+D.vag.length+"</p><p class=\"text-xs text-gray-500\">Total</p></div>";
h+="</div></div>";
h+='<button id="bChatVaga" class="w-full bg-teal-600 text-white py-4 rounded-2xl font-bold mt-4"><i class="fas fa-comments mr-2"></i>Falar com a Portaria sobre vaga</button>';
setTimeout(function(){
document.getElementById("bChatVaga").addEventListener("click",function(){ir("msg")});
},0);
return h;
}

function rVg(){
var h='<div class="flex gap-2 mb-4 overflow-x-auto pb-2">';
h+='<span class="flex items-center text-xs bg-white px-3 py-2 rounded-full shadow-sm whitespace-nowrap"><span class="w-3 h-3 bg-green-500 rounded-full mr-2"></span>Livre</span>';
h+='<span class="flex items-center text-xs bg-white px-3 py-2 rounded-full shadow-sm whitespace-nowrap"><span class="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Morador</span>';
h+='<span class="flex items-center text-xs bg-white px-3 py-2 rounded-full shadow-sm whitespace-nowrap"><span class="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>Visitante</span>';
h+="</div>";
h+='<div class="grid grid-cols-3 gap-3">';
for(var i=0;i<D.vag.length;i++){
var v=D.vag[i];
var co=v.st==="livre"?"bg-green-500":(v.st==="morador"?"bg-blue-500":"bg-yellow-500");
h+='<button data-vg="'+v.id+'" class="bg-white p-4 rounded-2xl shadow-sm text-center relative overflow-hidden">';
h+='<div class="absolute top-0 left-0 right-0 h-1 '+co+'"></div>';
h+='<p class="text-lg font-bold mt-1">'+v.nome+"</p>";
h+='<p class="text-[10px] text-gray-500 mt-2 uppercase font-semibold">'+v.st+"</p>";
if(v.res)h+='<p class="text-[9px] text-blue-600 mt-1">'+v.res+"</p>";
h+="</button>";
}
h+="</div>";
if(U.p==="f"){
h+='<button id="bRenomearVaga" class="w-full bg-purple-600 text-white py-4 rounded-2xl font-bold mt-6"><i class="fas fa-pen mr-2"></i>Renomear Vagas</button>';
}
setTimeout(function(){
var bs=document.querySelectorAll("[data-vg]");
for(var j=0;j<bs.length;j++){bs[j].addEventListener("click",function(){dVg(parseInt(this.getAttribute("data-vg")))})}
var bRen=document.getElementById("bRenomearVaga");
if(bRen)bRen.addEventListener("click",function(){ir("cf")});
},0);
return h;
}

function dVg(id){
var v=D.vag.filter(function(x){return x.id===id})[0];
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-2">Vaga '+v.nome+"</h2>"+
'<p class="text-sm text-gray-500 mb-4">'+v.inf+(v.res?" - Reserva: "+v.res:"")+"</p>"+
'<div class="space-y-2">'+
'<button data-st="livre" class="w-full py-3 rounded-xl bg-green-500 text-white font-bold">LIVRE</button>'+
'<button data-st="morador" class="w-full py-3 rounded-xl bg-blue-500 text-white font-bold">MORADOR</button>'+
'<button data-st="visitante" class="w-full py-3 rounded-xl bg-yellow-500 text-white font-bold">VISITANTE</button>'+
"</div>"+
'<input id="vI" placeholder="Ex: Apto 203 / ate 18h" class="w-full px-4 py-3 bg-white border rounded-xl mt-3">'+
'<button id="bSV" class="w-full bg-gray-800 text-white py-3 rounded-xl font-bold mt-2">Salvar</button>'+
'<button id="bVV" class="w-full text-gray-500 py-2">Voltar</button>';
setTimeout(function(){
var bs=document.querySelectorAll("[data-st]");
for(var i=0;i<bs.length;i++){bs[i].addEventListener("click",function(){
v.st=this.getAttribute("data-st");
if(v.st==="livre"){v.inf="Disponivel";v.res=null}
sv();toast("Vaga "+v.nome+" - "+v.st);ir("vg");
})}
document.getElementById("bSV").addEventListener("click",function(){
var t=document.getElementById("vI").value;
if(t)v.inf=t;
sv();toast("Ok!");ir("vg");
});
document.getElementById("bVV").addEventListener("click",function(){ir("vg")});
},0);
}

function rReservas(){
var h='<button id="bNRes" class="w-full bg-pink-600 text-white py-4 rounded-2xl font-bold mb-4"><i class="fas fa-calendar-plus mr-2"></i>Solicitar Reserva</button>';

// === RESERVAS APROVADAS (visível para todos) ===
h+='<h3 class="font-bold text-gray-800 mb-3">Reservas Aprovadas</h3>';
var res=D.reservas.filter(function(r){return r.status==="aprovada"||!r.status}).sort(function(a,b){return(a.data+a.hora).localeCompare(b.data+b.hora)});
if(!res.length)h+='<p class="text-sm text-gray-400">Nenhuma reserva aprovada.</p>';
for(var i=0;i<res.length;i++){
var r=res[i];var passada=r.data<hj();
// Portaria/Gestor pode editar/cancelar sempre (exceto realizadas)
var portariaPode=(U.p==="g"||U.p==="f")&&!passada;
// Morador pode editar/cancelar as SUAS reservas (exceto realizadas)
var moradorPode=(U.p==="m"&&r.apto===U.apto&&r.criadoPor==="Morador"&&!passada);
h+='<div class="bg-white p-4 rounded-2xl shadow-sm mb-3 '+(passada?"opacity-60":"")+'">';
h+='<div class="flex justify-between items-start mb-2"><div>';
h+='<p class="font-bold text-gray-800">'+r.area+"</p>";
h+='<p class="text-xs text-gray-500">'+r.data+" - "+r.hora+"</p>";
var quem=r.criadoPor?(r.criadoPor==="Morador"?"Apto "+r.apto:r.criadoPor):"Apto "+r.apto;
h+='<p class="text-xs text-gray-500">Reservado por: '+quem+"</p>";
h+="</div>";
if(U.p==="g"&&!passada)h+='<button data-delres="'+r.id+'" class="text-red-500 text-xs ml-2"><i class="fas fa-trash"></i></button>';
h+="</div>";
// Botões Editar/Cancelar para portaria E morador (nas suas próprias)
if(portariaPode||moradorPode){
h+='<div class="flex gap-2 mt-3">';
h+='<button data-editarres="'+r.id+'" class="flex-1 text-xs bg-blue-50 text-blue-700 py-2 rounded-lg font-bold"><i class="fas fa-pen mr-1"></i>Editar</button>';
h+='<button data-cancelarres="'+r.id+'" class="flex-1 text-xs bg-red-50 text-red-700 py-2 rounded-lg font-bold"><i class="fas fa-times mr-1"></i>Cancelar</button>';
h+="</div>";
}
if(passada)h+='<p class="text-xs text-gray-400 mt-2">Realizada</p>';
else h+='<p class="text-xs text-green-600 mt-2 font-bold">APROVADA</p>';
h+="</div>";
}

// === SOLICITAÇÕES PENDENTES (apenas portaria/gestor vê e aprova) ===
var pendentes=D.reservas.filter(function(r){return r.status==="pendente"});
if(pendentes.length&&(U.p==="g"||U.p==="f")){
h+='<h3 class="font-bold text-gray-800 mb-3 mt-6"><i class="fas fa-clock mr-2 text-yellow-500"></i>Solicitacoes Pendentes ('+pendentes.length+')</h3>';
for(var i=0;i<pendentes.length;i++){
var r=pendentes[i];
h+='<div class="bg-white p-4 rounded-2xl shadow-sm mb-3 border-l-4 border-yellow-500">';
h+='<div class="flex justify-between items-start mb-2"><div>';
h+='<p class="font-bold text-gray-800">'+r.area+'</p>';
h+='<p class="text-xs text-gray-500">'+r.data+" - "+r.hora+"</p>";
h+='<p class="text-xs text-gray-500">Apto '+r.apto+'</p>';
h+="</div>";
h+='<span class="text-[10px] px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 font-bold">PENDENTE</span></div>';
if(r.obs)h+='<p class="text-xs text-gray-500 mt-2">Obs: '+r.obs+"</p>";
h+='<div class="flex gap-2 mt-3">';
h+='<button data-aprovarres="'+r.id+'" class="flex-1 text-xs bg-green-50 text-green-700 py-2 rounded-lg font-bold">Aprovar</button>';
h+='<button data-recusarres="'+r.id+'" class="flex-1 text-xs bg-red-50 text-red-700 py-2 rounded-lg font-bold">Recusar</button>';
h+="</div></div>";
}
}

// === MINHAS SOLICITAÇÕES (apenas morador vê as que ELE criou) ===
if(U.p==="m"){
var minhas=D.reservas.filter(function(r){return r.apto===U.apto&&r.criadoPor==="Morador"});
if(minhas.length){
h+='<h3 class="font-bold text-gray-800 mb-3 mt-6">Minhas Solicitacoes</h3>';
for(var i=0;i<minhas.length;i++){
var r=minhas[i];
var stCor=r.status==="aprovada"?"bg-green-100 text-green-700":(r.status==="recusada"?"bg-red-100 text-red-700":"bg-yellow-100 text-yellow-700");
var stTxt=r.status==="aprovada"?"APROVADA":(r.status==="recusada"?"RECUSADA":"AGUARDANDO");
h+='<div class="bg-white p-4 rounded-2xl shadow-sm mb-3">';
h+='<div class="flex justify-between items-start mb-2"><div>';
h+='<p class="font-bold text-gray-800">'+r.area+'</p>';
h+='<p class="text-xs text-gray-500">'+r.data+" - "+r.hora+"</p>";
h+="</div>";
h+='<span class="text-[10px] px-2 py-1 rounded-full '+stCor+' font-bold">'+stTxt+'</span></div>';
if(r.justificativa)h+='<p class="text-xs text-gray-600 mt-2"><b>Resposta:</b> '+r.justificativa+"</p>";
// Morador pode editar/cancelar TODAS as suas reservas (exceto realizadas e recusadas)
if(r.data>=hj()&&r.status!=="recusada"){
h+='<div class="flex gap-2 mt-3">';
h+='<button data-editarres="'+r.id+'" class="flex-1 text-xs bg-blue-50 text-blue-700 py-2 rounded-lg font-bold"><i class="fas fa-pen mr-1"></i>Editar</button>';
h+='<button data-cancelarres="'+r.id+'" class="flex-1 text-xs bg-red-50 text-red-700 py-2 rounded-lg font-bold"><i class="fas fa-times mr-1"></i>Cancelar</button>';
h+="</div>";
}
h+="</div>";
}
}
}

setTimeout(function(){
document.getElementById("bNRes").addEventListener("click",fReserva);
var dels=document.querySelectorAll("[data-delres]");
for(var j=0;j<dels.length;j++){dels[j].addEventListener("click",function(){
if(confirm("Cancelar reserva?")){var id=parseInt(this.getAttribute("data-delres"));D.reservas=D.reservas.filter(function(x){return x.id!==id});sv();toast("Cancelada");ir("rs")}
})}
var aprovs=document.querySelectorAll("[data-aprovarres]");
for(var j=0;j<aprovs.length;j++){aprovs[j].addEventListener("click",function(){
var id=parseInt(this.getAttribute("data-aprovarres"));
var r=D.reservas.filter(function(x){return x.id===id})[0];
if(r){r.status="aprovada";sv();toast("Reserva aprovada!");ir("rs")}
})}
var recuss=document.querySelectorAll("[data-recusarres]");
for(var j=0;j<recuss.length;j++){recuss[j].addEventListener("click",function(){
var id=parseInt(this.getAttribute("data-recusarres"));
var r=D.reservas.filter(function(x){return x.id===id})[0];
if(r){
var justificativa=prompt("Justificativa da recusa:");
if(!justificativa){toast("Informe a justificativa");return}
r.status="recusada";r.justificativa=justificativa;
sv();toast("Reserva recusada.");ir("rs");
}
})}
var edits=document.querySelectorAll("[data-editarres]");
for(var j=0;j<edits.length;j++){edits[j].addEventListener("click",function(){
var id=parseInt(this.getAttribute("data-editarres"));
fEditarReserva(id);
})}
var cancels=document.querySelectorAll("[data-cancelarres]");
for(var j=0;j<cancels.length;j++){cancels[j].addEventListener("click",function(){
if(confirm("Cancelar esta reserva?")){
var id=parseInt(this.getAttribute("data-cancelarres"));
D.reservas=D.reservas.filter(function(x){return x.id!==id});
sv();toast("Reserva cancelada!");ir("rs");
}
})}
},0);
return h;
}

function fEditarReserva(id){
var r=D.reservas.filter(function(x){return x.id===id})[0];
if(!r)return;
var hoje=new Date().toISOString().split("T")[0];
var opts="";
for(var i=0;i<D.cfg.areas.length;i++){
opts+='<option '+(r.area===D.cfg.areas[i]?"selected":"")+'>'+D.cfg.areas[i]+"</option>";
}
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">Editar Reserva</h2>'+
'<p class="text-sm text-gray-500 mb-4">Ao editar, a reserva voltara para analise da portaria.</p>'+
'<div class="space-y-3">'+
'<select id="rArea" class="w-full px-4 py-3 bg-white border rounded-xl">'+opts+"</select>"+
'<div class="bg-blue-50 p-3 rounded-xl mb-2">'+
'<label class="text-xs font-semibold text-blue-800 block mb-1">Data da reserva</label>'+
'<input id="rData" type="date" min="'+hoje+'" value="'+r.data+'" class="w-full px-3 py-2 bg-white border rounded-lg">'+
'</div>'+
'<div class="grid grid-cols-2 gap-3">'+
'<div class="bg-blue-50 p-3 rounded-xl"><label class="text-xs font-semibold text-blue-800 block mb-1">Inicio (HH:MM)</label>'+
'<input id="rHoraI" type="text" value="'+r.horaI+'" maxlength="5" class="w-full px-3 py-2 bg-white border rounded-lg"></div>'+
'<div class="bg-blue-50 p-3 rounded-xl"><label class="text-xs font-semibold text-blue-800 block mb-1">Fim (HH:MM)</label>'+
'<input id="rHoraF" type="text" value="'+r.horaF+'" maxlength="5" class="w-full px-3 py-2 bg-white border rounded-lg"></div>'+
"</div>"+
'<input id="rObs" placeholder="Observacoes (opcional)" value="'+(r.obs||"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<button id="bSRes" class="w-full bg-blue-600 text-white py-4 rounded-xl font-bold">Salvar Alteracoes</button>'+
'<button id="bVRes" class="w-full text-gray-500 py-2">Cancelar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("rHoraI").addEventListener("input",function(){
var v=this.value.replace(/[^0-9]/g,"");
if(v.length>=2)v=v.slice(0,2)+":"+v.slice(2,4);
this.value=v;
});
document.getElementById("rHoraF").addEventListener("input",function(){
var v=this.value.replace(/[^0-9]/g,"");
if(v.length>=2)v=v.slice(0,2)+":"+v.slice(2,4);
this.value=v;
});
document.getElementById("bSRes").addEventListener("click",function(){
var area=document.getElementById("rArea").value;
var data=document.getElementById("rData").value;
var hi=document.getElementById("rHoraI").value;
var hf=document.getElementById("rHoraF").value;
var obs=document.getElementById("rObs").value;
if(!data||!hi||!hf){toast("Preencha data e horarios");return}
if(!/^\d{2}:\d{2}$/.test(hi)||!/^\d{2}:\d{2}$/.test(hf)){toast("Horario deve ser HH:MM");return}
var conflito=D.reservas.filter(function(x){return x.id!==id&&x.area===area&&x.data===data&&x.status==="aprovada"&&((hi>=x.horaI&&hi<x.horaF)||(hf>x.horaI&&hf<=x.horaF))});
if(conflito.length){toast("Conflito de horario!");return}
r.area=area;r.data=data;r.hora=hi+"-"+hf;r.horaI=hi;r.horaF=hf;r.obs=obs;
// Se editada pelo morador, volta para pendente
if(U.p==="m"){r.status="pendente";r.justificativa=""}
sv();toast("Reserva atualizada! Aguardando aprovacao da portaria.");ir("rs");
});
document.getElementById("bVRes").addEventListener("click",function(){ir("rs")});
},0);
}

function fReserva(){
var hoje=new Date().toISOString().split("T")[0];
var opts="";
for(var i=0;i<D.cfg.areas.length;i++)opts+="<option>"+D.cfg.areas[i]+"</option>";
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">Solicitar Reserva</h2>'+
'<p class="text-sm text-gray-500 mb-4">Sua solicitacao sera avaliada pela portaria.</p>'+
'<div class="space-y-3">'+
'<select id="rArea" class="w-full px-4 py-3 bg-white border rounded-xl">'+opts+"</select>"+
'<div class="bg-blue-50 p-3 rounded-xl mb-2">'+
'<label class="text-xs font-semibold text-blue-800 block mb-1">Data da reserva</label>'+
'<input id="rData" type="date" min="'+hoje+'" class="w-full px-3 py-2 bg-white border rounded-lg">'+
'</div>'+
'<div class="grid grid-cols-2 gap-3">'+
'<div class="bg-blue-50 p-3 rounded-xl"><label class="text-xs font-semibold text-blue-800 block mb-1">Inicio (HH:MM)</label>'+
'<input id="rHoraI" type="text" placeholder="14:00" maxlength="5" class="w-full px-3 py-2 bg-white border rounded-lg"></div>'+
'<div class="bg-blue-50 p-3 rounded-xl"><label class="text-xs font-semibold text-blue-800 block mb-1">Fim (HH:MM)</label>'+
'<input id="rHoraF" type="text" placeholder="18:00" maxlength="5" class="w-full px-3 py-2 bg-white border rounded-lg"></div>'+
"</div>"+
'<input id="rObs" placeholder="Observacoes (opcional)" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<button id="bSRes" class="w-full bg-pink-600 text-white py-4 rounded-xl font-bold">Enviar Solicitacao</button>'+
'<button id="bVRes" class="w-full text-gray-500 py-2">Voltar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("rHoraI").addEventListener("input",function(){
var v=this.value.replace(/[^0-9]/g,"");
if(v.length>=2)v=v.slice(0,2)+":"+v.slice(2,4);
this.value=v;
});
document.getElementById("rHoraF").addEventListener("input",function(){
var v=this.value.replace(/[^0-9]/g,"");
if(v.length>=2)v=v.slice(0,2)+":"+v.slice(2,4);
this.value=v;
});
document.getElementById("bSRes").addEventListener("click",function(){
var area=document.getElementById("rArea").value;
var data=document.getElementById("rData").value;
var hi=document.getElementById("rHoraI").value;
var hf=document.getElementById("rHoraF").value;
var obs=document.getElementById("rObs").value;
if(!data||!hi||!hf){toast("Preencha data e horarios");return}
if(!/^\d{2}:\d{2}$/.test(hi)||!/^\d{2}:\d{2}$/.test(hf)){toast("Horario deve ser HH:MM");return}
var conflito=D.reservas.filter(function(r){return r.area===area&&r.data===data&&r.status==="aprovada"&&((hi>=r.horaI&&hi<r.horaF)||(hf>r.horaI&&hf<=r.horaF))});
if(conflito.length){toast("Conflito de horario!");return}
var statusFinal=(U.p==="m")?"pendente":"aprovada";
var criadoPor=(U.p==="m")?"Morador":(U.p==="g"?"Gestor":"Portaria");
D.reservas.push({id:Date.now(),area:area,data:data,hora:hi+"-"+hf,horaI:hi,horaF:hf,apto:U.apto||"Portaria",nome:U.n||"Morador",obs:obs,status:statusFinal,justificativa:"",criadoPor:criadoPor});
sv();toast(statusFinal==="aprovada"?"Reserva criada e aprovada!":"Solicitacao enviada a portaria!");ir("rs");
});
document.getElementById("bVRes").addEventListener("click",function(){ir("rs")});
},0);
}

function rCh(){
var h='<button id="bNC2" class="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold mb-4"><i class="fas fa-plus mr-2"></i>Abrir Chamado</button>';
var ativos=D.chamados.filter(function(c){return c.status!=="resolvido"});
var resolvidos=D.chamados.filter(function(c){return c.status==="resolvido"});
h+='<h3 class="font-bold text-gray-800 mb-3">Em Andamento ('+ativos.length+")</h3>";
if(!ativos.length)h+='<p class="text-sm text-gray-400 mb-4">Nenhum.</p>';
for(var i=ativos.length-1;i>=0;i--){
var c=ativos[i];
h+='<div class="bg-white p-4 rounded-2xl shadow-sm mb-3 border-l-4 '+(c.status==="andamento"?"border-orange-500":"border-red-500")+'">';
h+='<div class="flex justify-between items-start mb-2"><p class="font-bold text-sm">'+c.proto+"</p>";
h+='<span class="text-[10px] px-2 py-1 rounded-full font-bold '+(c.status==="andamento"?"bg-orange-100 text-orange-700":"bg-red-100 text-red-700")+'">'+c.status.toUpperCase()+"</span></div>";
h+='<p class="text-sm text-gray-700 mb-1"><b>'+c.tipo+":</b> "+c.desc+"</p>";
h+='<p class="text-xs text-gray-500">'+c.contato+(c.protocoloComp?" - Prot. "+c.protocoloComp:"")+"</p>";
if(c.previsao)h+='<p class="text-xs text-blue-600 mt-1">Previsao: '+c.previsao+"</p>";
h+='<p class="text-[10px] text-gray-400 mt-2">'+c.criadoPor+" - "+c.criadoEm+"</p>";
if(U.p==="g"||U.p==="f"){
h+='<div class="flex gap-2 mt-3">';
h+='<button data-st="'+c.id+'" data-sv="andamento" class="flex-1 text-xs bg-orange-50 text-orange-700 py-2 rounded-lg font-bold">Andamento</button>';
h+='<button data-st="'+c.id+'" data-sv="resolvido" class="flex-1 text-xs bg-green-50 text-green-700 py-2 rounded-lg font-bold">Resolver</button>';
h+="</div>";
}
h+="</div>";
}
if(U.p==="g"&&resolvidos.length){
h+='<h3 class="font-bold text-gray-800 mb-3 mt-6">Historico ('+resolvidos.length+")</h3>";
for(var i=resolvidos.length-1;i>=0;i--){
var c=resolvidos[i];
h+='<div class="bg-white p-3 rounded-2xl shadow-sm mb-2 opacity-70">';
h+='<p class="text-xs font-bold">'+c.proto+" - "+c.tipo+"</p>";
h+='<p class="text-xs text-gray-500 mt-1">'+c.desc+"</p>";
if(c.resolucao)h+='<p class="text-xs text-green-700 mt-1"><b>Resolvido:</b> '+c.resolucao+"</p>";
h+="</div>";
}
}
setTimeout(function(){
document.getElementById("bNC2").addEventListener("click",fCh);
var bs=document.querySelectorAll("[data-st]");
for(var j=0;j<bs.length;j++){bs[j].addEventListener("click",function(){
var id=parseInt(this.getAttribute("data-st"));
var st=this.getAttribute("data-sv");
var c=D.chamados.filter(function(x){return x.id===id})[0];
if(st==="resolvido"){var r=prompt("Como foi resolvido?");if(!r)return;c.resolucao=r;c.resolvidoEm=hj()+" "+ag()}
c.status=st;sv();toast("Ok!");ir("ch");
})}
},0);
return h;
}

function fCh(){
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">Abrir Chamado</h2>'+
'<div class="space-y-3">'+
'<select id="chT" class="w-full px-4 py-3 bg-white border rounded-xl">'+
"<option>Queda de Energia (CEEE)</option><option>Queda de Agua (Corsan)</option><option>Elevador</option><option>Portao/Interfone</option><option>Manutencao Geral</option><option>Seguranca</option><option>Outro</option>"+
"</select>"+
'<textarea id="chD" rows="3" placeholder="Descreva..." class="w-full px-4 py-3 bg-white border rounded-xl"></textarea>'+
'<input id="chC" placeholder="Contato (ex: CEEE 0800...)" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="chP" placeholder="Protocolo da companhia" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="chV" placeholder="Previsao (ex: ate 18h)" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<button id="bSC2" class="w-full bg-orange-500 text-white py-4 rounded-xl font-bold">Abrir</button>'+
'<button id="bVC2" class="w-full text-gray-500 py-2">Cancelar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("bSC2").addEventListener("click",function(){
var t=document.getElementById("chT").value;
var d=document.getElementById("chD").value.trim();
if(!d){toast("Descreva");return}
var proto="CH-"+("00"+(D.chamados.length+1)).slice(-3);
D.chamados.push({id:Date.now(),proto:proto,tipo:t,desc:d,contato:document.getElementById("chC").value||"-",protocoloComp:document.getElementById("chP").value,previsao:document.getElementById("chV").value,status:"aberto",criadoPor:U.n,criadoEm:hj()+" "+ag(),resolucao:"",resolvidoEm:""});
sv();toast("Chamado "+proto+"!");ir("ch");
});
document.getElementById("bVC2").addEventListener("click",function(){ir("ch")});
},0);
}

function rPt(){
var f=D.func.filter(function(x){return x.id===U.id})[0];
if(!f){return '<p class="text-center text-gray-500 py-10">Perfil nao encontrado.</p>'}
var p=D.pto.filter(function(x){return x.fid===f.id&&x.d===hj()})[0]||{};
var sc=sv2?"":"filter:blur(6px)";
var h='<div class="bg-white p-6 rounded-3xl shadow-sm text-center mb-6">';
h+='<p class="text-sm text-gray-500">Horario</p>';
h+='<p class="text-5xl font-bold mt-1">'+ag()+"</p>";
h+='<div class="inline-flex items-center gap-2 mt-4 text-green-600 bg-green-50 py-2 px-4 rounded-full">';
h+='<i class="fas fa-map-marker-alt text-xs"></i><span class="text-xs font-semibold">GPS OK</span></div></div>';
h+='<div class="grid grid-cols-2 gap-3 mb-4">';
h+='<button data-bt="en" class="bg-green-500 text-white p-4 rounded-2xl font-bold">Entrada</button>';
h+='<button data-bt="as" class="bg-yellow-500 text-white p-4 rounded-2xl font-bold">Almoco</button>';
h+='<button data-bt="av" class="bg-orange-500 text-white p-4 rounded-2xl font-bold">Volta</button>';
h+='<button data-bt="sa" class="bg-red-500 text-white p-4 rounded-2xl font-bold">Saida</button>';
h+="</div>";
h+='<div class="bg-white p-4 rounded-2xl shadow-sm flex justify-between items-center">';
h+='<p class="font-bold text-sm">Salario: <span id="ts" style="'+sc+'">'+money(f.sal)+"</span></p>";
h+='<button id="bO" class="text-gray-400 px-2"><i class="fas '+(sv2?"fa-eye":"fa-eye-slash")+'"></i></button>';
h+="</div>";
h+='<div class="bg-white p-4 rounded-2xl shadow-sm mt-3">';
h+='<p class="font-bold text-sm mb-2">Hoje - '+fmtH(calcHoras(p))+"</p>";
h+='<div class="grid grid-cols-4 gap-2 text-center">';
h+='<div><p class="text-[10px] text-gray-400">Entrada</p><p class="text-sm font-bold">'+(p.en||"-")+"</p></div>";
h+='<div><p class="text-[10px] text-gray-400">Alm.S</p><p class="text-sm font-bold">'+(p.as||"-")+"</p></div>";
h+='<div><p class="text-[10px] text-gray-400">Alm.V</p><p class="text-sm font-bold">'+(p.av||"-")+"</p></div>";
h+='<div><p class="text-[10px] text-gray-400">Saida</p><p class="text-sm font-bold">'+(p.sa||"-")+"</p></div>";
h+="</div></div>";
return h;
}

function btPt(t){
var p=D.pto.filter(function(x){return x.fid===U.id&&x.d===hj()})[0];
if(!p){p={fid:U.id,d:hj()};D.pto.push(p)}
p[t]=ag();sv();toast("Registrado");ir("pt");
}

function rVi(){
var de=D.vis.filter(function(v){return v.st==="dentro"});
var h='<button id="bNV" class="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold mb-6"><i class="fas fa-plus mr-2"></i>Registrar Visita</button>';
h+='<h3 class="font-bold text-gray-800 mb-3">No local ('+de.length+")</h3>";
if(!de.length)h+='<p class="text-sm text-gray-400">Nenhum.</p>';
for(var i=0;i<de.length;i++){
var v=de[i];
h+='<div class="bg-white p-4 rounded-2xl shadow-sm mb-3 flex justify-between items-center">';
h+='<div><p class="font-bold text-sm">'+v.nome+"</p>";
h+='<p class="text-xs text-gray-500">Apto '+v.apto+" - "+v.en+"</p></div>";
h+='<button data-sv="'+v.id+'" class="text-xs bg-red-50 text-red-600 px-3 py-2 rounded-lg font-semibold">Liberar</button>';
h+="</div>";
}
setTimeout(function(){
document.getElementById("bNV").addEventListener("click",fVi);
var bs=document.querySelectorAll("[data-sv]");
for(var j=0;j<bs.length;j++){bs[j].addEventListener("click",function(){
var id=parseInt(this.getAttribute("data-sv"));
var v=D.vis.filter(function(x){return x.id===id})[0];
v.st="saiu";v.sa=ag();sv();toast("Liberado!");ir("vi");
})}
},0);
return h;
}

function fVi(){
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">Registrar Visita</h2>'+
'<div class="space-y-3">'+
'<input id="vN" placeholder="Nome" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="vA" placeholder="Apartamento" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<button id="bSVi" class="w-full bg-blue-600 text-white py-4 rounded-xl font-bold">Registrar</button>'+
'<button id="bVVi" class="w-full text-gray-500 py-2">Voltar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("bSVi").addEventListener("click",function(){
var n=document.getElementById("vN").value.trim();
var a=document.getElementById("vA").value.trim();
if(!n||!a){toast("Preencha");return}
D.vis.push({id:Date.now(),nome:n,apto:a,en:ag(),st:"dentro"});
sv();toast("Ok!");ir("vi");
});
document.getElementById("bVVi").addEventListener("click",function(){ir("vi")});
},0);
}

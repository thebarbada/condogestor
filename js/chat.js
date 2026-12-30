function rMsg(){
if(U.p==="g"){
var h='<div class="space-y-4">';
var esc={};
for(var i=0;i<D.msgs.length;i++){
var m=D.msgs[i];
if(m.escaladaPara==="gestor"&&m.apto.indexOf("func_")===-1){
if(!esc[m.apto])esc[m.apto]=[];
esc[m.apto].push(m);
}
}
h+='<div class="bg-white rounded-2xl shadow-sm p-4"><h3 class="font-bold text-gray-800 mb-3">Escaladas ('+Object.keys(esc).length+")</h3>";
var keys=Object.keys(esc);
if(!keys.length)h+='<p class="text-sm text-gray-400">Nenhuma.</p>';
for(var i=0;i<keys.length;i++){
var apto=keys[i];var msgs=esc[apto];var ult=msgs[msgs.length-1];
h+='<div class="flex justify-between items-center p-3 border-b last:border-0"><div class="flex-1">';
h+='<p class="font-bold text-sm">Apto '+apto+"</p>";
h+='<p class="text-xs text-gray-500">'+ult.txt+"</p>";
h+='<p class="text-[10px] text-orange-600">Por: '+ult.escaladaPor+"</p></div>";
h+='<button data-chat="'+apto+'" class="text-xs bg-orange-50 text-orange-600 px-3 py-1 rounded-lg font-semibold">Atender</button></div>';
}
h+="</div>";
h+='<div class="bg-white rounded-2xl shadow-sm p-4"><h3 class="font-bold text-gray-800 mb-3">Funcionarios</h3>';
for(var i=0;i<D.func.length;i++){
var f=D.func[i];
h+='<div class="flex justify-between items-center p-3 border-b last:border-0"><div>';
h+='<p class="font-bold text-sm">'+f.nome+"</p>";
h+='<p class="text-xs text-gray-500">'+f.cargo+"</p></div>";
h+='<button data-chat="func_'+f.id+'" class="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-lg font-semibold">Chat</button></div>';
}
h+="</div>";
h+='<div class="bg-white rounded-2xl shadow-sm p-4"><h3 class="font-bold text-gray-800 mb-3">Conversar com Morador</h3>';
h+='<div class="space-y-2 max-h-96 overflow-y-auto">';
for(var i=0;i<D.moradores.length;i++){
var m=D.moradores[i];
if(m.status!=="ativo")continue;
var on=isOnline(m);
var msgs=D.msgs.filter(function(x){return x.apto===m.apto});
var ult=msgs.length?msgs[msgs.length-1]:null;
h+='<button data-chat="'+m.apto+'" class="w-full flex justify-between items-center p-3 bg-gray-50 rounded-lg">';
h+='<div class="flex items-center gap-3"><div class="w-10 h-10 rounded-full flex items-center justify-center '+(on?"bg-green-100":"bg-gray-200")+'">';
h+='<i class="fas fa-door-open '+(on?"text-green-600":"text-gray-400")+'"></i></div>';
h+='<div class="text-left"><p class="font-bold text-sm">Apto '+m.apto+"</p>";
h+='<p class="text-xs text-gray-500">'+m.nome+(on?" - Online":"")+"</p>";
if(ult)h+='<p class="text-[10px] text-gray-400">Ultima: '+ult.txt.substring(0,30)+"...</p>";
h+="</div></div>";
h+='<i class="fas fa-chevron-right text-gray-400"></i></button>';
}
h+="</div></div></div>";
setTimeout(function(){
var bs=document.querySelectorAll("[data-chat]");
for(var j=0;j<bs.length;j++){bs[j].addEventListener("click",function(){chat(this.getAttribute("data-chat"))})}
},0);
return h;
}
var h='<div class="bg-white rounded-2xl shadow-sm p-4 mb-4"><h3 class="font-bold text-gray-800 mb-3">Conversas</h3>';
h+='<div class="space-y-3">';
var aps={};
for(var i=0;i<D.msgs.length;i++){
var m=D.msgs[i];
if(m.apto.indexOf("func_")===-1&&m.escaladaPara!=="gestor"){
if(!aps[m.apto])aps[m.apto]=[];
aps[m.apto].push(m);
}
}
var keys=Object.keys(aps);
if(!keys.length)h+='<p class="text-sm text-gray-400">Nenhuma conversa.</p>';
for(var i=0;i<keys.length;i++){
var apto=keys[i];var msgs=aps[apto];var ult=msgs[msgs.length-1];
h+='<div class="bg-white p-4 rounded-2xl shadow-sm">';
h+='<div class="flex justify-between items-start mb-2"><div class="flex items-center gap-2">';
h+='<div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"><i class="fas fa-door-open text-blue-600"></i></div>';
h+='<div><p class="font-bold text-gray-800">Apto '+apto+"</p>";
h+='<p class="text-[10px] text-gray-400">'+msgs.length+" mensagens</p></div></div>";
h+='<button data-del="'+apto+'" class="text-red-400 text-xs"><i class="fas fa-trash"></i></button></div>';
h+='<p class="text-sm text-gray-600 mb-2">'+ult.txt+"</p>";
h+='<button data-chat="'+apto+'" class="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-lg font-semibold">Abrir</button></div>';
}
h+="</div>";
setTimeout(function(){
var bs=document.querySelectorAll("[data-chat]");
for(var j=0;j<bs.length;j++){bs[j].addEventListener("click",function(){chat(this.getAttribute("data-chat"))})}
var ds2=document.querySelectorAll("[data-del]");
for(var j=0;j<ds2.length;j++){ds2[j].addEventListener("click",function(){
if(confirm("Apagar conversa?")){var ap=this.getAttribute("data-del");D.msgs=D.msgs.filter(function(m){return m.apto!==ap});sv();toast("Apagada");ir("msg")}
})}
},0);
return h;
}

function chat(apto){
for(var i=0;i<D.msgs.length;i++){if(D.msgs[i].apto===apto)D.msgs[i].lido=true}
var mor=D.moradores.filter(function(m){return m.apto===apto})[0];
if(mor){mor.ultimaAtiv=Date.now()}
sv();
var msgs=D.msgs.filter(function(m){return m.apto===apto});
var titulo=apto.indexOf("func_")===0?"Funcionario":"Apto "+apto;
var isEsc=msgs.length>0&&msgs[msgs.length-1].escaladaPara==="gestor";
var h='<div class="flex items-center gap-2 mb-4">';
h+='<button id="bVC" class="text-gray-400"><i class="fas fa-arrow-left"></i></button>';
h+='<div class="w-10 h-10 '+(apto.indexOf("func_")===0?"bg-green-100":"bg-blue-100")+' rounded-full flex items-center justify-center">';
h+='<i class="fas '+(apto.indexOf("func_")===0?"fa-user-tie":"fa-door-open")+" "+(apto.indexOf("func_")===0?"text-green-600":"text-blue-600")+'"></i></div>';
h+='<div class="flex-1"><h2 class="font-bold text-lg">'+titulo+"</h2>";
h+='<p class="text-[10px] text-gray-400">'+msgs.length+" mensagens"+(isEsc?" - ESCALADA":"")+"</p></div>";
if(U.p==="f"&&!isEsc&&apto.indexOf("func_")===-1)h+='<button id="bEsc" class="text-xs bg-orange-500 text-white px-3 py-2 rounded-lg font-bold">Escalar</button>';
if(U.p==="g"&&isEsc)h+='<button id="bDev" class="text-xs bg-green-500 text-white px-3 py-2 rounded-lg font-bold">Devolver</button>';
h+="</div>";
h+='<div id="chatArea" class="space-y-3 mb-4 max-h-96 overflow-y-auto pb-2">';
for(var i=0;i<msgs.length;i++){
var m=msgs[i];
var cls="them";
if(m.de==="Gestor")cls="gestor";
else if(m.de==="Portaria")cls="me";
h+='<div class="chat-msg '+cls+' p-3 shadow-sm">';
h+='<p class="text-[10px] opacity-70 mb-1">'+m.de+" - "+m.hora+"</p>";
h+='<p class="text-sm">'+m.txt+"</p></div>";
}
h+="</div>";
h+='<textarea id="cT" rows="2" placeholder="Responder..." class="w-full px-4 py-3 bg-white border rounded-xl mb-3"></textarea>';
h+='<button id="bSC" class="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Enviar</button>';
document.getElementById("c").innerHTML=h;
setTimeout(function(){
var ca=document.getElementById("chatArea");
if(ca)ca.scrollTop=ca.scrollHeight;
document.getElementById("bVC").addEventListener("click",function(){ir("msg")});
document.getElementById("bSC").addEventListener("click",function(){
var t=document.getElementById("cT").value.trim();
if(!t){toast("Digite algo");return}
D.msgs.push({id:Date.now(),apto:apto,txt:t,hora:ag(),data:hj(),de:U.p==="g"?"Gestor":"Portaria",lido:false,escaladaPara:isEsc?"gestor":null});
sv();chat(apto);
});
var be=document.getElementById("bEsc");
if(be)be.addEventListener("click",function(){
if(confirm("Escalar para o Gestor?")){
for(var i=0;i<msgs.length;i++)msgs[i].escaladaPara="gestor";
D.msgs.push({id:Date.now(),apto:apto,txt:"[ESCALADA PARA O GESTOR]",hora:ag(),data:hj(),de:"Sistema",lido:false,escaladaPara:"gestor",escaladaPor:U.n});
sv();toast("Escalada!");chat(apto);
}
});
var bd=document.getElementById("bDev");
if(bd)bd.addEventListener("click",function(){
if(confirm("Devolver ao Porteiro?")){
for(var i=0;i<msgs.length;i++)msgs[i].escaladaPara=null;
D.msgs.push({id:Date.now(),apto:apto,txt:"[DEVOLVIDA AO PORTEIRO]",hora:ag(),data:hj(),de:"Sistema",lido:false,escaladaPara:null});
sv();toast("Devolvida!");chat(apto);
}
});
},0);
}

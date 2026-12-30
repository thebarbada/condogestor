function rRh(){
var h='<p class="text-sm text-gray-500 mb-4">Periodo: '+mesAtual()+" - Ponto de hoje: "+hj()+"</p>";
h+='<div class="bg-white rounded-2xl shadow-sm p-4 mb-4"><h3 class="font-bold text-sm mb-2">Ponto do Dia</h3>';
for(var i=0;i<D.func.length;i++){
var f=D.func[i];
var p=D.pto.filter(function(x){return x.fid===f.id&&x.d===hj()})[0];
h+='<div class="flex justify-between items-center py-2 border-b last:border-0"><div>';
h+='<p class="text-sm font-semibold">'+f.nome+"</p>";
if(p)h+='<p class="text-[10px] text-gray-400">'+(p.en||"-")+" / "+(p.as||"-")+" / "+(p.av||"-")+" / "+(p.sa||"-")+"</p>";
else h+='<p class="text-[10px] text-gray-400">Sem registro</p>';
h+="</div>";
if(p)h+='<button data-cp="'+f.id+'" class="text-xs bg-yellow-50 text-yellow-700 px-2 py-1 rounded"><i class="fas fa-pen"></i></button>';
h+="</div>";
}
h+="</div>";
for(var i=0;i<D.func.length;i++){
var f=D.func[i];
var ates=D.atestados.filter(function(a){return a.fid===f.id}).length;
var fts=D.faltas.filter(function(a){return a.fid===f.id}).length;
h+='<div class="bg-white p-4 rounded-2xl shadow-sm mb-3">';
h+='<div class="flex justify-between items-start mb-2"><div>';
h+='<p class="font-bold text-gray-800">'+f.nome+"</p>";
h+='<p class="text-xs text-gray-500">'+f.cargo+" - "+money(f.sal)+(f.vt?" - VT":"")+(f.adiant?" - Adiant.":"")+"</p>";
h+="</div><div class=\"text-right\">";
h+='<p class="text-[10px] text-gray-400">'+(ates?ates+" atest. ":"")+(fts?fts+" faltas":"")+"</p>";
h+="</div></div>";
h+='<div class="grid grid-cols-4 gap-2 mt-3">';
h+='<button data-cc="'+f.id+'" class="bg-blue-600 text-white py-2 rounded-xl text-xs font-bold">Contracheque</button>';
h+='<button data-ate="'+f.id+'" class="bg-green-500 text-white py-2 rounded-xl text-xs font-bold">Atestado</button>';
h+='<button data-fal="'+f.id+'" class="bg-red-500 text-white py-2 rounded-xl text-xs font-bold">Falta</button>';
h+='<button data-his="'+f.id+'" class="bg-gray-600 text-white py-2 rounded-xl text-xs font-bold">Hist.</button>';
h+="</div></div>";
}
setTimeout(function(){
var cc=document.querySelectorAll("[data-cc]");
for(var j=0;j<cc.length;j++){cc[j].addEventListener("click",function(){contracheque(parseInt(this.getAttribute("data-cc")))})}
var at=document.querySelectorAll("[data-ate]");
for(var j=0;j<at.length;j++){at[j].addEventListener("click",function(){formAte(parseInt(this.getAttribute("data-ate")))})}
var fa=document.querySelectorAll("[data-fal]");
for(var j=0;j<fa.length;j++){fa[j].addEventListener("click",function(){formFal(parseInt(this.getAttribute("data-fal")))})}
var hi=document.querySelectorAll("[data-his]");
for(var j=0;j<hi.length;j++){hi[j].addEventListener("click",function(){histFunc(parseInt(this.getAttribute("data-his")))})}
var cp=document.querySelectorAll("[data-cp]");
for(var j=0;j<cp.length;j++){cp[j].addEventListener("click",function(){cPt(parseInt(this.getAttribute("data-cp")))})}
},0);
return h;
}

function contracheque(fid){
var f=D.func.filter(function(x){return x.id===fid})[0];
var hm=horasMes(fid);
var diasTrab=0;
for(var i=0;i<7;i++)if(f.esc[i].d!=="Folga")diasTrab++;
var estMes=diasTrab*4.3;
var horasEff=hm>0?hm/60:estMes*8;
var vDia=f.sal/30;
var vHora=f.sal/220;
var fts=D.faltas.filter(function(a){return a.fid===fid&&a.data.indexOf(mesAtual())!==-1});
var diasFalta=0;
for(var i=0;i<fts.length;i++)diasFalta+=fts[i].dias||1;
var descFalta=diasFalta*vDia;
var ates=D.atestados.filter(function(a){return a.fid===fid&&a.data.indexOf(mesAtual())!==-1});
var he=Math.max(0,horasEff-8*estMes);
var vHE=he*vHora*1.5;
var inss=f.sal*0.09;
var vt=f.vt?f.sal*0.06:0;
var liq=f.sal+vHE-inss-vt-descFalta;
var adiant=f.adiant?liq*0.4:0;
var saldo=liq-adiant;
var h='<div class="bg-white rounded-2xl shadow-sm p-5 mb-4">';
h+='<div class="text-center border-b pb-3 mb-3">';
h+='<p class="font-bold text-lg">'+D.cfg.nome+"</p>";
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
if(ates.length)h+='<p class="text-xs text-blue-600 mb-3">Atestados: '+ates.length+" (sem desconto)</p>";
h+='<div class="bg-gray-100 rounded-xl p-3 flex justify-between font-bold text-lg"><span>Liquido</span><span>'+money(liq)+"</span></div>";
if(f.adiant){
h+='<div class="mt-2 text-sm">';
h+='<div class="flex justify-between"><span>Adiant. 15 (40%)</span><span>'+money(adiant)+"</span></div>";
h+='<div class="flex justify-between font-bold text-green-700 border-t pt-1 mt-1"><span>Saldo</span><span>'+money(saldo)+"</span></div></div>";
}
h+="</div>";
h+='<div class="grid grid-cols-2 gap-3">';
h+='<button id="bImp" class="bg-gray-800 text-white py-4 rounded-xl font-bold">Imprimir</button>';
h+='<button id="bVol" class="bg-gray-200 text-gray-700 py-4 rounded-xl font-bold">Voltar</button>';
h+="</div>";
document.getElementById("c").innerHTML=h;
setTimeout(function(){
document.getElementById("bImp").addEventListener("click",function(){window.print()});
document.getElementById("bVol").addEventListener("click",function(){ir("rh")});
},0);
}

function formAte(fid){
var f=D.func.filter(function(x){return x.id===fid})[0];
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-2">Anexar Atestado</h2>'+
'<p class="text-sm text-gray-500 mb-4">'+f.nome+"</p>"+
'<div class="space-y-3">'+
'<input id="aD" type="date" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="aQ" type="number" value="1" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<select id="aT" class="w-full px-4 py-3 bg-white border rounded-xl">'+
"<option>Atestado Medico</option><option>Atestado Odontologico</option><option>Declaracao</option><option>Licenca Maternidade</option>"+
"</select>"+
'<textarea id="aO" rows="2" placeholder="Obs..." class="w-full px-4 py-3 bg-white border rounded-xl"></textarea>'+
'<div class="bg-blue-50 p-3 rounded-xl">'+
'<label class="text-xs font-bold text-blue-800 block mb-2"><i class="fas fa-paperclip mr-1"></i>Anexar Documento (imagem ou PDF)</label>'+
'<input id="aFile" type="file" accept="image/*,.pdf" class="w-full px-3 py-2 bg-white border rounded-lg text-sm">'+
'<p class="text-[10px] text-gray-500 mt-1">Max 2MB. O arquivo sera salvo no navegador.</p>'+
'<div id="previewArea" class="mt-2"></div>'+
'</div>'+
'<button id="bSA" class="w-full bg-green-600 text-white py-4 rounded-xl font-bold">Salvar</button>'+
'<button id="bVA" class="w-full text-gray-500 py-2">Voltar</button>'+
"</div>";
setTimeout(function(){
var fileInput=document.getElementById("aFile");
var previewArea=document.getElementById("previewArea");
fileInput.addEventListener("change",function(e){
var file=e.target.files[0];
if(!file)return;
if(file.size>2*1024*1024){toast("Arquivo muito grande (max 2MB)");fileInput.value="";return}
var reader=new FileReader();
reader.onload=function(ev){
previewArea.innerHTML='<p class="text-xs text-green-600"><i class="fas fa-check mr-1"></i>Arquivo carregado: '+file.name+'</p>';
if(file.type.startsWith("image/")){
previewArea.innerHTML+='<img src="'+ev.target.result+'" class="mt-2 max-w-full rounded-lg" style="max-height:150px">';
}
};
reader.readAsDataURL(file);
});
document.getElementById("bSA").addEventListener("click",function(){
var d=document.getElementById("aD").value;
var q=parseInt(document.getElementById("aQ").value)||1;
var t=document.getElementById("aT").value;
var o=document.getElementById("aO").value;
if(!d){toast("Data?");return}
var fileInput=document.getElementById("aFile");
var anexo=null;
if(fileInput.files&&fileInput.files[0]){
var reader=new FileReader();
reader.onload=function(ev){
anexo=ev.target.result;
D.atestados.push({id:Date.now(),fid:fid,data:d,dias:q,tipo:t,obs:o,por:U.n,anexo:anexo,nomeArquivo:fileInput.files[0].name});
sv();toast("Atestado registrado com anexo!");ir("rh");
};
reader.readAsDataURL(fileInput.files[0]);
}else{
D.atestados.push({id:Date.now(),fid:fid,data:d,dias:q,tipo:t,obs:o,por:U.n,anexo:null,nomeArquivo:""});
sv();toast("Atestado registrado!");ir("rh");
}
});
document.getElementById("bVA").addEventListener("click",function(){ir("rh")});
},0);
}

function formFal(fid){
var f=D.func.filter(function(x){return x.id===fid})[0];
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-2">Registrar Falta</h2>'+
'<p class="text-sm text-gray-500 mb-4">'+f.nome+"</p>"+
'<div class="space-y-3">'+
'<input id="fD" type="date" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="fQ" type="number" value="1" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<select id="fT" class="w-full px-4 py-3 bg-white border rounded-xl">'+
"<option>Falta injustificada</option><option>Atraso</option><option>Saida antecipada</option>"+
"</select>"+
'<button id="bSFal" class="w-full bg-red-600 text-white py-4 rounded-xl font-bold">Registrar</button>'+
'<button id="bVFal" class="w-full text-gray-500 py-2">Voltar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("bSFal").addEventListener("click",function(){
var d=document.getElementById("fD").value;
var q=parseInt(document.getElementById("fQ").value)||1;
var t=document.getElementById("fT").value;
if(!d){toast("Data?");return}
D.faltas.push({id:Date.now(),fid:fid,data:d,dias:q,tipo:t,por:U.n});
sv();toast("Registrada!");ir("rh");
});
document.getElementById("bVFal").addEventListener("click",function(){ir("rh")});
},0);
}

function histFunc(fid){
var f=D.func.filter(function(x){return x.id===fid})[0];
var ates=D.atestados.filter(function(a){return a.fid===fid});
var fts=D.faltas.filter(function(a){return a.fid===fid});
var pts=D.pto.filter(function(x){return x.fid===fid});
var h='<h2 class="font-bold text-lg mb-4">Historico - '+f.nome+"</h2>";
h+='<div class="bg-white rounded-2xl shadow-sm p-4 mb-3"><h3 class="font-bold text-sm mb-2 text-green-700">Atestados ('+ates.length+")</h3>";
if(!ates.length)h+='<p class="text-xs text-gray-400">Nenhum.</p>';
for(var i=ates.length-1;i>=0;i--){
h+='<div class="bg-green-50 p-2 rounded-lg mb-2">';
h+='<p class="text-xs">'+ates[i].data+' - '+ates[i].tipo+' - '+ates[i].dias+'d</p>';
if(ates[i].obs)h+='<p class="text-[10px] text-gray-600">'+ates[i].obs+'</p>';
if(ates[i].anexo){
h+='<p class="text-[10px] text-blue-600 mt-1"><a href="'+ates[i].anexo+'" target="_blank" class="underline"><i class="fas fa-paperclip mr-1"></i>Ver documento: '+ates[i].nomeArquivo+'</a></p>';
}
h+='</div>';
}
h+="</div>";
h+='<div class="bg-white rounded-2xl shadow-sm p-4 mb-3"><h3 class="font-bold text-sm mb-2 text-red-700">Faltas ('+fts.length+")</h3>";
if(!fts.length)h+='<p class="text-xs text-gray-400">Nenhuma.</p>';
for(var i=fts.length-1;i>=0;i--)h+='<p class="text-xs py-1 border-b last:border-0">'+fts[i].data+' - '+fts[i].tipo+' - '+fts[i].dias+'d</p>';
h+="</div>";
h+='<div class="bg-white rounded-2xl shadow-sm p-4 mb-3"><h3 class="font-bold text-sm mb-2">Ponto ('+pts.length+")</h3>";
if(!pts.length)h+='<p class="text-xs text-gray-400">Nenhum.</p>';
for(var i=pts.length-1;i>=0;i--){
var p=pts[i];
h+='<p class="text-xs py-1 border-b last:border-0">'+p.d+' - '+(p.en||"-")+' / '+(p.sa||"-")+' - '+fmtH(calcHoras(p))+'</p>';
}
h+="</div>";
h+='<button id="bVH" class="w-full bg-gray-200 text-gray-700 py-4 rounded-xl font-bold">Voltar</button>';
document.getElementById("c").innerHTML=h;
setTimeout(function(){document.getElementById("bVH").addEventListener("click",function(){ir("rh")})},0);
}

function cPt(id){
var p=D.pto.filter(function(x){return x.fid===id&&x.d===hj()})[0]||{};
document.getElementById("c").innerHTML=
'<h2 class="font-bold text-lg mb-4">Corrigir Ponto</h2>'+
'<div class="space-y-3">'+
'<input id="cE" placeholder="Entrada" value="'+(p.en||"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="cA" placeholder="Saida Almoco" value="'+(p.as||"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="cV" placeholder="Volta Almoco" value="'+(p.av||"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<input id="cS" placeholder="Saida" value="'+(p.sa||"")+'" class="w-full px-4 py-3 bg-white border rounded-xl">'+
'<button id="bSC" class="w-full bg-blue-600 text-white py-4 rounded-xl font-bold">Salvar</button>'+
'<button id="bVC" class="w-full text-gray-500 py-2">Voltar</button>'+
"</div>";
setTimeout(function(){
document.getElementById("bSC").addEventListener("click",function(){
p.en=document.getElementById("cE").value;
p.as=document.getElementById("cA").value;
p.av=document.getElementById("cV").value;
p.sa=document.getElementById("cS").value;
if(!D.pto.filter(function(x){return x.fid===id&&x.d===hj()}).length)D.pto.push(p);
sv();toast("Corrigido!");ir("rh");
});
document.getElementById("bVC").addEventListener("click",function(){ir("rh")});
},0);
}

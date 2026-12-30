var D,U,COD_RECUP=null,EMAIL_RECUP=null,sv2=true;

function pad(){
return{
cfg:{nome:"Res. Parque das Flores",apt:40,vag:6,vis:2,
areas:["Salao de Festas","Churrasqueira","Quadra"]},
func:[{id:1,nome:"Carlos Silva",cpf:"123.456.789-00",
cargo:"Porteiro",sal:2450,vt:true,adiant:true,
email:"carlos@condo.com",status:"ativo",redefSenha:false,
login:"carlos",senha:"123",
esc:[{d:"Dia",h:"07:00-15:00"},{d:"Noite",h:"19:00-07:00"},
{d:"Folga",h:""},{d:"Dia",h:"07:00-15:00"},
{d:"Noite",h:"19:00-07:00"},{d:"Folga",h:""},{d:"Folga",h:""}]}],
vag:[],vis:[],oco:[],com:[],
mural:[{id:1,txt:"Bem-vindos!",autor:"Sistema",hora:"00:00",
data:new Date().toLocaleDateString("pt-BR")}],
pto:[],msgs:[],reservas:[],chamados:[],atestados:[],
faltas:[],moradores:[],solicitacoes:[]
};
}

function gv(){
D.vag=[];var n=1;
for(var i=0;i<D.cfg.vag-D.cfg.vis;i++){
D.vag.push({id:n,num:String(n).padStart(2,"0"),
nome:"Vaga "+String(n).padStart(2,"0"),
st:"livre",inf:"Disponivel",res:null});n++;
}
for(var j=0;j<D.cfg.vis;j++){
D.vag.push({id:n,num:"V"+(j+1),nome:"Visitante "+(j+1),
st:"livre",inf:"Visitante",res:null});n++;
}
}

function gMor(){
if(!D.moradores||D.moradores.length===0){
D.moradores=[];
for(var i=1;i<=D.cfg.apt;i++){
D.moradores.push({apto:String(i).padStart(3,"0"),
nome:"Apto "+String(i).padStart(3,"0"),
email:"",senha:"123456",app:false,ultimaAtiv:0,
status:"ativo",redefSenha:true,naoPerturbe:false});
}
}
while(D.moradores.length<D.cfg.apt){
D.moradores.push({apto:String(D.moradores.length+1)
.padStart(3,"0"),nome:"Apto "+String(D.moradores.length+1)
.padStart(3,"0"),email:"",senha:"123456",app:false,
ultimaAtiv:0,status:"ativo",redefSenha:true,naoPerturbe:false});
}
}

function sv(){try{localStorage.setItem("cg7",JSON.stringify(D))}catch(e){}}

function ld(){
try{var s=localStorage.getItem("cg7");D=s?JSON.parse(s):pad()}
catch(e){D=pad()}
if(!D.vag||!D.vag.length)gv();
if(!D.chamados)D.chamados=[];
if(!D.atestados)D.atestados=[];
if(!D.faltas)D.faltas=[];
if(!D.reservas)D.reservas=[];
if(!D.solicitacoes)D.solicitacoes=[];
if(!D.cfg.areas)D.cfg.areas=["Salao de Festas","Churrasqueira","Quadra"];
gMor();sv();
}

function hj(){return new Date().toLocaleDateString("pt-BR")}
function ag(){return new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})}
function ds(){return new Date().getDay()}
function mesAtual(){var d=new Date();return("0"+(d.getMonth()+1)).slice(-2)+"/"+d.getFullYear()}
function toMin(t){if(!t)return null;var p=t.split(":");return parseInt(p[0])*60+parseInt(p[1])}
function calcHoras(p){
var e=toMin(p.en),as=toMin(p.as),av=toMin(p.av),sa=toMin(p.sa);
if(e==null||sa==null)return 0;
var tot=sa-e;if(as!=null&&av!=null)tot-=(av-as);
return Math.max(0,tot);
}
function horasMes(fid){
var tot=0;
for(var i=0;i<D.pto.length;i++){
var p=D.pto[i];
if(p.fid===fid&&p.d.indexOf(mesAtual())!==-1)tot+=calcHoras(p);
}
return tot;
}
function fmtH(min){var h=Math.floor(min/60),m=min%60;return h+"h"+("0"+m).slice(-2)}
function money(v){return"R$ "+v.toFixed(2).replace(".",",")}
function genCod(){return Math.floor(100000+Math.random()*900000).toString()}
function isOnline(m){
if(m.naoPerturbe)return false;
return m.ultimaAtiv&&(Date.now()-m.ultimaAtiv)<3600000;
}

function toast(m){
document.getElementById("tm").textContent=m;
var t=document.getElementById("t");
t.style.transform="translateY(16px)";
setTimeout(function(){t.style.transform="translateY(-150px)"},2200);
}

function entrar(){
var u=document.getElementById("u").value.trim().toLowerCase();
var s=document.getElementById("s").value;
if(u==="admin"&&s==="admin"){
U={p:"g",n:"Administrador",email:"admin@condo.com",senha:"admin"};
abrir();return;
}
for(var i=0;i<D.func.length;i++){
var f=D.func[i];
if(f.login===u&&f.senha===s){
if(f.status!=="ativo"){toast("Perfil "+f.status+". Contate o gestor.");return}
if(f.redefSenha){
U={p:"f",id:f.id,n:f.nome,cargo:f.cargo,email:f.email,senha:f.senha};
mostrarRedef();return;
}
U={p:"f",id:f.id,n:f.nome,cargo:f.cargo,email:f.email,senha:f.senha};
abrir();return;
}
}
for(var i=0;i<D.moradores.length;i++){
var m=D.moradores[i];
if(m.apto.toLowerCase()===u&&m.senha===s){
if(m.status!=="ativo"){toast("Perfil "+m.status+". Contate a portaria.");return}
if(m.redefSenha){
U={p:"m",apto:m.apto,n:m.nome,email:m.email,senha:m.senha,naoPerturbe:m.naoPerturbe||false,bloqueados:m.bloqueados||[]};
mostrarRedef();return;
}
U={p:"m",apto:m.apto,n:m.nome,email:m.email,senha:m.senha,naoPerturbe:m.naoPerturbe||false,bloqueados:m.bloqueados||[]};
abrir();return;
}
}
toast("Usuario ou senha invalidos");
}

function mostrarRecup(){
document.getElementById("login").classList.add("hidden");
document.getElementById("recup").classList.remove("hidden");
document.getElementById("recupEtapa1").classList.remove("hidden");
document.getElementById("recupEtapa2").classList.add("hidden");
}
function mostrarRedef(){
document.getElementById("login").classList.add("hidden");
document.getElementById("redef").classList.remove("hidden");
}
function mostrarTrocarSenha(){
document.getElementById("app").classList.add("hidden");
document.getElementById("trocarSenha").classList.remove("hidden");
}
function voltarLogin(){
document.getElementById("recup").classList.add("hidden");
document.getElementById("redef").classList.add("hidden");
document.getElementById("trocarSenha").classList.add("hidden");
document.getElementById("login").classList.remove("hidden");
}
function voltarApp(){
document.getElementById("trocarSenha").classList.add("hidden");
document.getElementById("app").classList.remove("hidden");
document.getElementById("app").classList.add("flex");
}

function enviarCodigo(){
var email=document.getElementById("recupEmail").value.trim().toLowerCase();
var achou=(email==="admin@condo.com");
if(!achou){
for(var i=0;i<D.func.length;i++){
if(D.func[i].email&&D.func[i].email.toLowerCase()===email){achou=true;break}
}
}
if(!achou){
for(var i=0;i<D.moradores.length;i++){
if(D.moradores[i].email&&D.moradores[i].email.toLowerCase()===email){achou=true;break}
}
}
if(!achou){toast("E-mail nao cadastrado");return}
COD_RECUP=genCod();EMAIL_RECUP=email;
document.getElementById("codGerado").textContent=COD_RECUP;
document.getElementById("recupEtapa1").classList.add("hidden");
document.getElementById("recupEtapa2").classList.remove("hidden");
toast("Codigo gerado");
}

function redefinirSenha(){
var cod=document.getElementById("recupCod").value.trim();
var nova=document.getElementById("recupNova").value;
if(cod!==COD_RECUP){toast("Codigo incorreto");return}
if(nova.length<4){toast("Senha muito curta");return}
if(EMAIL_RECUP==="admin@condo.com"){toast("Senha admin redefinida");voltarLogin();return}
for(var i=0;i<D.func.length;i++){
if(D.func[i].email&&D.func[i].email.toLowerCase()===EMAIL_RECUP){
D.func[i].senha=nova;D.func[i].redefSenha=false;sv();
toast("Senha redefinida!");voltarLogin();return;
}
}
for(var i=0;i<D.moradores.length;i++){
if(D.moradores[i].email&&D.moradores[i].email.toLowerCase()===EMAIL_RECUP){
D.moradores[i].senha=nova;D.moradores[i].redefSenha=false;sv();
toast("Senha redefinida!");voltarLogin();return;
}
}
}

function salvarNovaSenha(){
var n=document.getElementById("rdNova").value;
var c=document.getElementById("rdConf").value;
if(n!==c){toast("Senhas nao conferem");return}
if(n.length<4){toast("Senha muito curta");return}
if(U.p==="f"){
for(var i=0;i<D.func.length;i++){
if(D.func[i].id===U.id){D.func[i].senha=n;D.func[i].redefSenha=false;U.senha=n;sv();break}
}
}
else if(U.p==="m"){
for(var i=0;i<D.moradores.length;i++){
if(D.moradores[i].apto===U.apto){D.moradores[i].senha=n;D.moradores[i].redefSenha=false;U.senha=n;sv();break}
}
}
toast("Senha atualizada!");
document.getElementById("redef").classList.add("hidden");
abrir();
}

function salvarTrocaSenha(){
var atual=document.getElementById("tsAtual").value;
var nova=document.getElementById("tsNova").value;
var conf=document.getElementById("tsConf").value;
if(atual!==U.senha){toast("Senha atual incorreta");return}
if(nova!==conf){toast("Senhas nao conferem");return}
if(nova.length<4){toast("Senha muito curta");return}
if(U.p==="g"){U.senha=nova}
else if(U.p==="f"){
for(var i=0;i<D.func.length;i++){
if(D.func[i].id===U.id){D.func[i].senha=nova;U.senha=nova;sv();break}
}
}
else if(U.p==="m"){
for(var i=0;i<D.moradores.length;i++){
if(D.moradores[i].apto===U.apto){D.moradores[i].senha=nova;D.moradores[i].redefSenha=false;U.senha=nova;sv();break}
}
}
toast("Senha trocada!");voltarApp();
}

function abrir(){
document.getElementById("login").classList.add("hidden");
var a=document.getElementById("app");
a.classList.remove("hidden");a.classList.add("flex");
document.getElementById("sub").textContent=D.cfg.nome;
mn();ir("ini");
}

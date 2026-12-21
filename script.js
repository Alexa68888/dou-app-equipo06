const KEY = "dou_estado";
let estado = { pantalla:"inicio", nombre:"", precio:0, categoria:"Tecnología", usos:60, pausada:false, recordatorio:null };

function goTo(nombre){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById("screen-"+nombre).classList.add("active");
  estado.pantalla = nombre;
  guardar();
}
function guardar(){ localStorage.setItem(KEY, JSON.stringify(estado)); }
function cargar(){
  const data = localStorage.getItem(KEY);
  if(data){
    estado = JSON.parse(data);
    document.getElementById("inp-nombre").value = estado.nombre||"";
    document.getElementById("inp-precio").value = estado.precio||"";
    document.getElementById("inp-categoria").value = estado.categoria||"Tecnología";
    document.getElementById("inp-usos").value = estado.usos||60;
    document.getElementById("slider-usos").value = Math.min(estado.usos||60,300);
    if(estado.precio>0) calcular();
    goTo(estado.pantalla||"inicio");
  }
}
function analizar(){
  const nombre = document.getElementById("inp-nombre").value.trim();
  const precio = parseFloat(document.getElementById("inp-precio").value);
  const categoria = document.getElementById("inp-categoria").value;
  if(!nombre || isNaN(precio) || precio<=0){ alert("Ingresa un nombre y un precio válido."); return; }
  estado.nombre=nombre; estado.precio=precio; estado.categoria=categoria;
  calcular(); guardar(); goTo("reality");
}
function calcular(){
  const p = estado.precio;
  document.getElementById("eq-precio").textContent = "$"+p.toFixed(0);
  document.getElementById("eq-productos").textContent = Math.floor(p/6);
  document.getElementById("eq-comidas").textContent = Math.floor(p/18);
  document.getElementById("eq-mensualidades").textContent = Math.floor(p/45);
  const valorAnio = p*1.05;
  document.getElementById("sc-valor").textContent = "$"+valorAnio.toFixed(2);
  document.getElementById("sc-sub").textContent = "Valor estimado en 1 año · +$"+(valorAnio-p).toFixed(2);
  ["rc","cu"].forEach(pref=>{
    document.getElementById(pref+"-nombre").textContent = estado.nombre;
    document.getElementById(pref+"-categoria").textContent = estado.categoria;
    document.getElementById(pref+"-precio").textContent = "$"+p.toFixed(2);
  });
  const usos = estado.usos||60;
  document.getElementById("uc-valor").textContent = usos+" usos";
  document.getElementById("res-valor").textContent = "$"+(p/usos).toFixed(2);
  document.getElementById("res-formula").textContent = "$"+p.toFixed(0)+" ÷ "+usos+" usos";
}
function syncUsos(valor, origen){
  let usos = parseInt(valor)||1; if(usos<1) usos=1;
  estado.usos = usos;
  if(origen==="slider") document.getElementById("inp-usos").value = usos;
  if(origen==="input") document.getElementById("slider-usos").value = Math.min(usos,300);
  calcular(); guardar();
}
function pausar(){ estado.pausada=true; guardar(); document.getElementById("feedback").textContent="✅ Compra pausada. Tómate tu tiempo para reflexionar."; }
function recordar(){ estado.recordatorio=new Date(Date.now()+24*60*60*1000).toISOString(); guardar(); document.getElementById("feedback").textContent="⏰ Te recordaremos en 24 horas. Revisa esta pantalla mañana."; }
cargar();
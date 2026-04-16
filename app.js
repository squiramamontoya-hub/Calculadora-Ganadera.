let data=Storage.get("ganado");

function calcular(){
  const a=animal.value.trim();
  const p=+peso.value;
  const c=+costo.value;
  const pr=+precio.value;

  if(!a||!p||!c||!pr) return alert("Completa todos los datos");

  const ingreso=p*pr;
  const ganancia=ingreso-c;

  resultadoBox.innerHTML=`
    <h3>Resultado</h3>
    <p><b>Animal:</b> ${a}</p>
    <p><b>Peso:</b> ${p} kg</p>
    <p><b>Ingreso:</b> $${ingreso}</p>
    <p><b>Costo:</b> $${c}</p>
    <p><b>Ganancia:</b> $${ganancia}</p>
  `;

  data.push({
    id:Date.now(),
    numero:data.length+1,
    animal:a,
    peso:p,
    ganancia
  });

  Storage.save("ganado",data);
  UI.render(data);
}

function eliminar(id){
  data=data.filter(i=>i.id!==id);
  data.forEach((i,index)=>i.numero=index+1);
  Storage.save("ganado",data);
  UI.render(data);
}

function limpiar(){
  if(!confirm("¿Eliminar todo el historial?")) return;

  data=[];
  Storage.save("ganado",data);
  UI.render(data);
  resultadoBox.innerHTML="";
}

UI.render(data);

async function guardar(){

const data = {

nombre: document.getElementById("nombre").value,
edad: document.getElementById("edad").value,
ocupacion: document.getElementById("ocupacion").value,
lugar: document.getElementById("lugar").value,

p1: document.getElementById("p1").value,
p2: document.getElementById("p2").value,
p3: document.getElementById("p3").value,
p4: document.getElementById("p4").value,
p5: document.getElementById("p5").value,
p6: document.getElementById("p6").value,
p7: document.getElementById("p7").value,
p8: document.getElementById("p8").value

};

await fetch("/entrevistas",{

method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)

});

alert("Entrevista guardada");

location.reload();

}


const audioA = new Audio();
const audioB = new Audio();

const vinylA = document.getElementById("vinylA");
const vinylB = document.getElementById("vinylB");

/* CARGAR ARCHIVOS */

/* PLAY */

playA.onclick=()=>{

audioA.play();

vinylA.classList.add("playing");

};

playB.onclick=()=>{

audioB.play();

vinylB.classList.add("playing");

};

/* PAUSE */

pauseA.onclick=()=>{

audioA.pause();

vinylA.classList.remove("playing");

};

pauseB.onclick=()=>{

audioB.pause();

vinylB.classList.remove("playing");

};

/* REPEAT */

repeatA.onclick=()=>{

audioA.loop=!audioA.loop;

};

repeatB.onclick=()=>{

audioB.loop=!audioB.loop;

};

/* VOLUMEN */

volumeA.oninput=e=>{

audioA.volume=e.target.value;

};

volumeB.oninput=e=>{

audioB.volume=e.target.value;

};

/* VELOCIDAD */

speedA.oninput=e=>{

audioA.playbackRate=e.target.value;

};

speedB.oninput=e=>{

audioB.playbackRate=e.target.value;

};

/* CROSSFADER */

crossfader.oninput=e=>{

const valor=e.target.value/100;

audioA.volume=1-valor;

audioB.volume=valor;

};

const progressA =
document.getElementById("progressA");

const progressB =
document.getElementById("progressB");

const timeA =
document.getElementById("timeA");

const timeB =
document.getElementById("timeB");

function formatTime(segundos){

const min =
Math.floor(segundos / 60);

const sec =
Math.floor(segundos % 60);

return `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;

}

audioA.addEventListener("timeupdate",()=>{

if(audioA.duration){

const porcentaje =
(audioA.currentTime / audioA.duration) * 100;

progressA.value = porcentaje;

timeA.innerHTML =
`${formatTime(audioA.currentTime)}
 /
${formatTime(audioA.duration)}`;

}

});

audioB.addEventListener("timeupdate",()=>{

if(audioB.duration){

const porcentaje =
(audioB.currentTime / audioB.duration) * 100;

progressB.value = porcentaje;

timeB.innerHTML =
`${formatTime(audioB.currentTime)}
 /
${formatTime(audioB.duration)}`;

}

});

progressA.addEventListener("input",()=>{

audioA.currentTime =
(progressA.value / 100)
*
audioA.duration;

});


progressB.addEventListener("input",()=>{

audioB.currentTime =
(progressB.value / 100)
*
audioB.duration;

});

const folderInput =
document.getElementById("folderInput");

const listaCanciones =
document.getElementById("listaCanciones");

let biblioteca = [];

folderInput.addEventListener("change",(e)=>{

listaCanciones.innerHTML="";
biblioteca=[];

const archivos =
Array.from(e.target.files);

const canciones =
archivos.filter(file =>
file.type.startsWith("audio/")
);

canciones.forEach((archivo,index)=>{

biblioteca.push(archivo);
console.log("Cargado:", archivo.name);

const div =
document.createElement("div");

div.className="cancion";

div.draggable=true;

div.innerHTML=`
<span>${archivo.name}</span>

<div>
<button onclick="cargarDeckA(${index})">
A
</button>

<button onclick="cargarDeckB(${index})">
B
</button>
</div>
`;

div.addEventListener("dragstart",()=>{


div.classList.add("dragging");

});

div.addEventListener("dragend",()=>{

div.classList.remove("dragging");

});

listaCanciones.appendChild(div);

});

});

function cargarDeckA(index){

const archivo =
biblioteca[index];

audioA.src =
URL.createObjectURL(archivo);

document.getElementById("songNameA")
.innerText = archivo.name;

}

function cargarDeckB(index){

const archivo =
biblioteca[index];

audioB.src =
URL.createObjectURL(archivo);

document.getElementById("songNameB")
.innerText = archivo.name;

}

function cargarDeckA(index){

const archivo = biblioteca[index];

audioA.src = URL.createObjectURL(archivo);

document.getElementById("songNameA").innerText = archivo.name;

audioA.play();

vinylA.classList.add("playing");

}

function cargarDeckB(index){

const archivo = biblioteca[index];

audioB.src = URL.createObjectURL(archivo);

document.getElementById("songNameB").innerText = archivo.name;

audioB.play();

vinylB.classList.add("playing");

}

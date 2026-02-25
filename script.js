let carrito = [];
let productoTemporal = null;
let indiceEditando = null;

/* CONFIGURACIÓN REAL DE PAQUETES */
const configuracionPaquetes = {
    "Paquete 1": {
    sabores: ["Mazapán","Kinder Delice","Hershey","Oreo","Durazno","Plátano"],
    cantidadSabores: 1
    },
    "Paquete 2": {
    sabores: ["Mazapán","Kinder Delice","Hershey","Oreo","Durazno","Plátano"],
    cantidadSabores: 1
    },
    "Paquete 3": {
    sabores: ["Mazapán","Kinder Delice","Hershey","Oreo","Durazno","Plátano"],
    cantidadSabores: 2
    }
};

/* NOTIFICACIÓN VISUAL */
function mostrarNotificacion(msg,color="#ff4f81"){
    const n=document.getElementById("notificacion");
    n.innerText=msg;
    n.style.background=color;
    n.classList.add("mostrar");
    setTimeout(()=>n.classList.remove("mostrar"),3000);
}

/* ABRIR MODAL O AGREGAR DIRECTO */
function abrirModal(nombre,precio,index=null){

    const config = configuracionPaquetes[nombre];

  // Si no lleva sabores → se agrega directo
    if(config.cantidadSabores === 0){
    carrito.push({
    nombre: nombre,
    precio: precio,
    cantidadSabores: 0
    });
    actualizarCarrito();
    mostrarNotificacion("Producto agregado ✔","#4CAF50");
    return;
    }

    productoTemporal = {
    nombre,
    precio,
    cantidadSabores: config.cantidadSabores
    };

    indiceEditando = index;

    document.getElementById("tituloModal").innerText =
    "Selecciona " + config.cantidadSabores + " sabor(es)";

    let contenedor=document.getElementById("listaSabores");
    contenedor.innerHTML="";

    config.sabores.forEach(sabor=>{
    contenedor.innerHTML+=`
    <label>
    <input type="${config.cantidadSabores===1?'radio':'checkbox'}"
    name="sabor" value="${sabor}"> ${sabor}
    </label><br>`;
    });

    contenedor.innerHTML+="<p><small>Incluye Nutella y Lechera</small></p>";

    document.getElementById("modalSabores").style.display="flex";
}

function cerrarModal(){
    document.getElementById("modalSabores").style.display="none";
}

/* CONFIRMAR SABORES */
function confirmarSabor(){
    let seleccionados=[...document.querySelectorAll("input[name='sabor']:checked")]
    .map(el=>el.value);

    if(seleccionados.length!==productoTemporal.cantidadSabores){
    mostrarNotificacion(
    "Selecciona exactamente "+productoTemporal.cantidadSabores+" sabor(es)",
    "#f44336"
    );
    return;
    }

    let nombreFinal = productoTemporal.nombre +
    " - Sabor(es): " + seleccionados.join(", ");

    if(indiceEditando!==null){
    carrito[indiceEditando] = {
    ...productoTemporal,
    nombre:nombreFinal
    };
    }else{
    carrito.push({
    ...productoTemporal,
    nombre:nombreFinal
    });
    mostrarNotificacion("Producto agregado ✔","#4CAF50");
    }

    actualizarCarrito();
    cerrarModal();
    indiceEditando=null;
}

/* ACTUALIZAR CARRITO */
function actualizarCarrito(){
    let lista=document.getElementById("listaCarrito");
    lista.innerHTML="";
    let total=0;

    carrito.forEach((item,index)=>{
    total+=item.precio;
    lista.innerHTML+=`
    <div>
        <strong>${item.nombre}</strong><br>
        $${item.precio}<br>
        <button onclick="editarProducto(${index})">✏️</button>
        <button onclick="eliminarProducto(${index})">❌</button>
    </div><hr>`;
    });

    document.getElementById("total").innerText="Total: $"+total;
}

/* EDITAR */
function editarProducto(index){
    let producto=carrito[index];

    if(producto.cantidadSabores === 0){
    mostrarNotificacion("Este paquete no tiene sabores para editar","#f44336");
    return;
    }

    abrirModal(
    producto.nombre.split(" - ")[0],
    producto.precio,
    index
    );
}

/* ELIMINAR */
function eliminarProducto(index){
    carrito.splice(index,1);
    actualizarCarrito();
    mostrarNotificacion("Producto eliminado","#f44336");
}

/* VACIAR */
function vaciarCarrito(){
    carrito=[];
    actualizarCarrito();
    mostrarNotificacion("Carrito vaciado","#f44336");
}

/* PANEL */
function abrirCarrito(){
    document.getElementById("carritoPanel").classList.add("activo");
}

function cerrarCarrito() {
    document.getElementById("carritoPanel").classList.remove("activo");
}

function mostrarProgramacion(){
    document.getElementById("programacion").style.display=
    document.getElementById("programar").value==="si"?"block":"none";
}

/* ENVIAR WHATSAPP */
function enviarWhatsApp(){


    let nombre=document.getElementById("nombre").value.trim();
    let telefono=document.getElementById("telefono").value.trim();
    let direccion=document.getElementById("direccion").value.trim();
    let nota=document.getElementById("nota").value.trim();
    let instrucciones=document.getElementById("instrucciones").value.trim();

    if(!nombre||!telefono||!direccion){
    mostrarNotificacion("Completa los datos","#f44336");
    return;
    }

    if(carrito.length===0){
    mostrarNotificacion("Carrito vacío","#f44336");
    return;
    }

    let total=carrito.reduce((a,b)=>a+b.precio,0);
    let fechaActual=new Date().toLocaleString();

    let mensaje=`Pedido realizado el: ${fechaActual}\n\n`;
    mensaje+=`Cliente: ${nombre}\nTeléfono: ${telefono}\nDirección: ${direccion}\n\nPedido:\n`;

    carrito.forEach(item=>{
    mensaje+=`- ${item.nombre} $${item.precio}\n`;
    });

    mensaje+=`\nTotal: $${total}\n`;

    if(nota !==""){
        mensaje+='\nNota sobre el pedido:\n'+nota+'\n';
    }

    if(instrucciones !==""){
        mensaje+='\nInstrucciones especiales:\n'+instrucciones+'\n';
    }

    if(document.getElementById("programar").value==="si"){
    mensaje+=`Programado para: ${
    document.getElementById("fecha").value
    } ${document.getElementById("hora").value}`;
    }else{
    mensaje+="Entrega: Lo antes posible";
    }
window.open("https://api.whatsapp.com/send?phone=522281787869&text="+encodeURIComponent(mensaje), 
"_blank"
);

}


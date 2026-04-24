import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SHMaquinaria } from '../../servicios/s-h-maquinaria';
import { SCarrito } from '../../servicios/s-carrito';
import { FormsModule } from '@angular/forms';

@Component({ 
  selector: 'app-c-h-maquinaria',
  imports: [CommonModule, FormsModule],
  templateUrl: './c-h-maquinaria.html',
  styleUrl: './c-h-maquinaria.css',
})
export class CHMaquinaria {

  herramientasMaquinaria : any[] = [];
  mensajeCarrito: String = '';

  constructor(private SHMaquinaria : SHMaquinaria, private SCarrito: SCarrito){
    this.SHMaquinaria.arregloMaquinaria;
  }

  ngOnInit(){ 
    this.herramientasMaquinaria = this.SHMaquinaria.consultarMaquinaria()
    console.log(this.herramientasMaquinaria);
  }


  agregarCarrito(producto:any){
  const productoCarrito = { ...producto }; // copia del objeto
  //la funcion recibe el objeto copiado y lo agrega al arreglo 
  this.SCarrito.agregarProducto(productoCarrito);
  

  //mensaje de confirmacion
  producto.mensajeCarrito = "Se agregó al carrito";
  setTimeout(() => {
    this.mensajeCarrito = "";
    } , 1000);
  }



}

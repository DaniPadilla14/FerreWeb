import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Productos } from '../../servicios/productos';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import { SCarrito } from '../../servicios/s-carrito';


@Component({
  selector: 'app-detalle-producto',
  imports: [CommonModule,FormsModule],  
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.css',
})
export class DetalleProducto {

  id: number = 0;
  producto: any;
  mensajeCarrito = "";
  cantidad: number = 1;
  
  constructor(private route: ActivatedRoute,
              private productosService: Productos,
              private SCarrito: SCarrito,
              private cd: ChangeDetectorRef
  ) {}



ngOnInit() {
  this.route.paramMap.subscribe(params => {

    const idParam = params.get('id');
    console.log("PARAM MAP:", idParam);

    if (idParam) {
      const id = Number(idParam);

      this.productosService.obtenerProducto(id).subscribe({
        next: (res) => {
          console.log("RESPUESTA API:", res);
          this.producto = res;
          this.cd.detectChanges();
        },
        error: (err) => {
          console.error("ERROR API:", err);
        }
      });

    } else {
      console.error("ID no válido");
    }

  });
}



agregarCarrito(){

  const productoCarrito = {
    ...this.producto,
    cantidad: this.cantidad
  };

  this.SCarrito.agregarProducto(productoCarrito);

  this.mensajeCarrito = "Se agregó al carrito";

  setTimeout(() => {
    this.mensajeCarrito = "";
  }, 1000);
}

regresar() {
  window.history.back();
}

}

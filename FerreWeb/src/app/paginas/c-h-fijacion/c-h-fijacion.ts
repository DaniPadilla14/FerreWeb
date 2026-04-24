import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Productos } from '../../servicios/productos';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-c-h-fijacion',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './c-h-fijacion.html', 
  styleUrl: './c-h-fijacion.css',
})
export class CHFijacion { 

  tornilleria: any[] = [];
  mensajeCarrito: String = ''; 

    //se agregó al constructor el servicio - carrito
  constructor(private productosService: Productos,
              private cd: ChangeDetectorRef
   ){}
 
  ngOnInit(){
    this.cargarProductos();
  }

 cargarProductos(){
    this.productosService.obtenerProductos().subscribe({
      next:(data:any[])=>{
        console.log(data);

        this.tornilleria = data
          .filter(p => p.idCategoria == 4)  
          console.log(this.tornilleria);
          this.cd.detectChanges();
      },
        error:(err)=>{
          console.error(err);
        }
    });
  }

}

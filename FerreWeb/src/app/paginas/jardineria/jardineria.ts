import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Productos } from '../../servicios/productos';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-jardineria',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './jardineria.html',
  styleUrl: './jardineria.css',
})
export class Jardineria {
    
  jardineria: any[] = [];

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

        this.jardineria = data
          .filter(p => p.idCategoria == 9)
          console.log(this.jardineria);
          this.cd.detectChanges();
      },
        error:(err)=>{
          console.error(err);
        }
    });
  }

} 

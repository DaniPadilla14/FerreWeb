import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';//importamos la libreria para el uso del for
import { Productos } from '../../servicios/productos';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-c-h-materiales',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './c-h-materiales.html',
  styleUrl: './c-h-materiales.css',
})
export class CHMateriales {

  materiales : any[] = []; 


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

        this.materiales = data
          .filter(p => p.idCategoria == 3)
          console.log(this.materiales);
          this.cd.detectChanges();
      },
        error:(err)=>{
          console.error(err);
        }
    });
  }


}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Productos } from '../../servicios/productos';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

//componente donde se hace todo el front y se inyecta los servicios
@Component({
  selector: 'app-c-h-electricas',
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './c-h-electricas.html',
  styleUrl: './c-h-electricas.css', 
})
export class CHElectricas {
  
  herramientasElectricas: any[] = [];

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

        this.herramientasElectricas = data
          .filter(p => p.idCategoria == 2)
          console.log(this.herramientasElectricas);
          this.cd.detectChanges();
      },
        error:(err)=>{
          console.error(err);
        }
    });
  }


}

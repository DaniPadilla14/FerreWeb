import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Productos } from '../../servicios/productos';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-c-h-manuales',
  imports: [CommonModule, FormsModule, RouterLink], 
  templateUrl: './c-h-manuales.html',
  styleUrl: './c-h-manuales.css',
})
export class CHManuales {

  herramientasManuales: any[] = [];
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

        this.herramientasManuales = data
          .filter(p => p.idCategoria == 1)
          console.log(this.herramientasManuales);
          this.cd.detectChanges(); 
      },
        error:(err)=>{
          console.error(err);
        }
    });
  }




}
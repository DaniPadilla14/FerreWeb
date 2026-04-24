import { Component } from '@angular/core';
import { Productos } from '../../servicios/productos';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, RouterLink], 
  templateUrl: './home.html',
  styleUrl: './home.css',
}) 
export class Home { 

  productos: any = [];


  constructor(private productosService: Productos,
              private cd: ChangeDetectorRef
  ){}

  ngOnInit(){
    this.cargarProductos();
  }

  cargarProductos(){
    this.productosService.obtenerProductos().subscribe({
      next:(data:any[])=>{
        this.productos = data;
        this.cd.detectChanges();
      },
      error:(err)=>{
        console.error(err);
      }
    });
  }

  get herramientasManuales(){
    return this.productos.filter((p:any)  => p.idCategoria == 1);
  }

  get herramientasElectricas(){
    return this.productos.filter((p:any) => p.idCategoria == 2);
  }

  get materiales(){
    return this.productos.filter((p:any) => p.idCategoria == 3);
  }

  get tornilleria(){
    return this.productos.filter((p:any) => p.idCategoria == 4);
  }

  get jardineria(){
    return this.productos.filter((p:any) => p.idCategoria == 9);
  }  
}
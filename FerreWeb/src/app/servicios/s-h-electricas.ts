import { Injectable } from '@angular/core';
//servisio donde se realiza toda la logica

@Injectable({
  providedIn: 'root',
})

export class SHElectricas {
  arregloHElectricas: any[] =[
    {
      id: 1,
      nombre: 'Cable de Red',
      descripcion: 'Cable de red de 100 metros',
      precio: 50,
      cantidad: 1,
      stock: 200,
      imagen: 'cinta_met.png'
    },
    {
      id: 2,
      nombre: 'Interruptor',
      descripcion: 'Interruptor de pared',
      precio:   100,
      cantidad: 1,
      stock: 200,
      imagen: 'cinta_met.png'
    },
    {
      id: 3,
      nombre: 'Tomacorriente',
      descripcion: 'Tomacorriente de 2 pines',
      precio: 200,
      cantidad: 1,
      stock: 200,
      imagen: 'cinta_met.png'
    }
  ];

  consultarHElectricas(){
    return this.arregloHElectricas
  }
}
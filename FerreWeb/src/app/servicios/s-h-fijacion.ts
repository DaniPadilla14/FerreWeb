import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SHFijacion {
  
  herramientasFijacion: any[] = [
    {
      id: 1,
      nombre: 'Cable de Red',
      descripcion: 'Cable de red de 100 metros',
      precio: 50,
      imagen: 'cinta_met.png'
    },

    {
      id: 2,
      nombre: 'Cable de Red',
      descripcion: 'Cable de red de 100 metros',
      precio: 50,
      imagen: 'cinta_met.png'
    },

    {
      id: 3,
      nombre: 'Cable de Red',
      descripcion: 'Cable de red de 100 metros',
      precio: 50,
      imagen: 'cinta_met.png'
    }
  ];

  consultarHFijacion(){
    return this.herramientasFijacion;
  }
}

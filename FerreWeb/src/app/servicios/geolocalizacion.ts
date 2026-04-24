import { Injectable } from '@angular/core';

export type UbicacionActual = {
  latitud: number;
  longitud: number;
  precision: number;
};

@Injectable({
  providedIn: 'root',
})
export class Geolocalizacion {
  obtenerUbicacionActual(): Promise<UbicacionActual> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject('Geolocalizacion no soportada en este navegador.');
        return;
      }

      navigator.geolocation.getCurrentPosition(
        position => {
          resolve({
            latitud: position.coords.latitude,
            longitud: position.coords.longitude,
            precision: position.coords.accuracy,
          });
        },
        error => {
          reject(error.message || 'No fue posible obtener tu ubicacion.');
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        },
      );
    });
  }
}

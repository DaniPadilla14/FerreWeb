import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Geolocalizacion, UbicacionActual } from '../../servicios/geolocalizacion';

type Sucursal = {
  nombre: string;
  direccion: string;
  horario: string;
  telefono: string;
  center: { lat: number; lng: number };
  markerLabel: string;
  mapaUrl: SafeResourceUrl | null;
  distanciaKm?: number;
};

@Component({
  selector: 'app-sucursales',
  imports: [CommonModule],
  templateUrl: './sucursales.html',
  styleUrl: './sucursales.css',
})
export class Sucursales {
  ubicacionActual: UbicacionActual | null = null;
  errorUbicacion = '';
  obteniendoUbicacion = false;
  mapaUsuarioUrl: SafeResourceUrl | null = null;
  sucursalMasCercana: Sucursal | null = null;

  readonly sucursales: Sucursal[] = [
    {
      nombre: 'Sucursal Centro Monterrey',
      direccion: 'Av. Benito Juarez 320, Centro, Monterrey, Nuevo Leon',
      horario: 'Lunes a sabado, 8:00 AM a 7:00 PM',
      telefono: '81 1234 5678',
      center: { lat: 25.6714, lng: -100.3090 },
      markerLabel: 'C',
      mapaUrl: null,
    },
    {
      nombre: 'Sucursal San Nicolas',
      direccion: 'Av. Universidad 602, San Nicolas de los Garza, Nuevo Leon',
      horario: 'Lunes a sabado, 8:30 AM a 6:30 PM',
      telefono: '81 2345 6789',
      center: { lat: 25.7503, lng: -100.2869 },
      markerLabel: 'N',
      mapaUrl: null,
    },
    {
      nombre: 'Sucursal Valle Oriente',
      direccion: 'Av. Lazaro Cardenas 2400, San Pedro Garza Garcia, Nuevo Leon',
      horario: 'Lunes a domingo, 9:00 AM a 6:00 PM',
      telefono: '81 3456 7890',
      center: { lat: 25.6516, lng: -100.3340 },
      markerLabel: 'S',
      mapaUrl: null,
    },
  ];

  constructor(
    private sanitizer: DomSanitizer,
    private geolocalizacion: Geolocalizacion,
  ) {
    this.sucursales.forEach(sucursal => {
      sucursal.mapaUrl = this.crearMapaEmbed(sucursal.center.lat, sucursal.center.lng, 15);
    });
  }

  obtenerMiUbicacion() {
    this.obteniendoUbicacion = true;
    this.errorUbicacion = '';

    this.geolocalizacion.obtenerUbicacionActual()
      .then(ubicacion => {
        this.ubicacionActual = ubicacion;
        this.mapaUsuarioUrl = this.crearMapaEmbed(ubicacion.latitud, ubicacion.longitud, 14);
        this.actualizarDistancias();
      })
      .catch(error => {
        this.errorUbicacion = error;
      })
      .finally(() => {
        this.obteniendoUbicacion = false;
      });
  }

  obtenerRutaUrl(sucursal: Sucursal): string {
    const destino = `${sucursal.center.lat},${sucursal.center.lng}`;

    if (!this.ubicacionActual) {
      return `https://www.google.com/maps/search/?api=1&query=${destino}`;
    }

    const origen = `${this.ubicacionActual.latitud},${this.ubicacionActual.longitud}`;
    return `https://www.google.com/maps/dir/?api=1&origin=${origen}&destination=${destino}&travelmode=driving`;
  }

  private crearMapaEmbed(lat: number, lng: number, zoom: number): SafeResourceUrl {
    const url = `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  private actualizarDistancias() {
    if (!this.ubicacionActual) {
      return;
    }

    this.sucursalMasCercana = null;

    this.sucursales.forEach(sucursal => {
      sucursal.distanciaKm = this.calcularDistanciaKm(
        this.ubicacionActual!.latitud,
        this.ubicacionActual!.longitud,
        sucursal.center.lat,
        sucursal.center.lng,
      );
    });

    this.sucursalMasCercana = [...this.sucursales]
      .sort((a, b) => (a.distanciaKm ?? Number.MAX_VALUE) - (b.distanciaKm ?? Number.MAX_VALUE))[0];
  }

  private calcularDistanciaKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const radioTierraKm = 6371;
    const dLat = this.gradosARadianes(lat2 - lat1);
    const dLon = this.gradosARadianes(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.gradosARadianes(lat1)) *
      Math.cos(this.gradosARadianes(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Number((radioTierraKm * c).toFixed(1));
  }

  private gradosARadianes(valor: number): number {
    return valor * (Math.PI / 180);
  }
}

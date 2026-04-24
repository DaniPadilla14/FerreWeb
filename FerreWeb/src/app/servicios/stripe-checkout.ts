import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { VentasAdmin } from './ventas-admin';

interface StripeCheckoutRequest {
  items: Array<{
    idProducto: number;
    cantidad: number;
  }>;
  successUrl: string;
  cancelUrl: string;
  currency: string;
}

interface StripeCheckoutResponse {
  sessionId: string;
  checkoutUrl: string;
}

@Injectable({
  providedIn: 'root',
})
export class StripeCheckout {
  private readonly apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private ventasAdmin: VentasAdmin,
  ) {}

  crearSesionCheckout(items: any[]): Observable<StripeCheckoutResponse> {
    this.ventasAdmin.registrarVentaPendiente(items);

    const payload: StripeCheckoutRequest = {
      items: items.map((item) => ({
        idProducto: item.id ?? item.idProducto,
        cantidad: item.cantidad,
      })),
      successUrl: `${window.location.origin}/checkout/exito`,
      cancelUrl: `${window.location.origin}/checkout/cancelado`,
      currency: 'mxn',
    };

    return this.http.post<StripeCheckoutResponse>(`${this.apiUrl}/pagos/checkout`, payload);
  }
}

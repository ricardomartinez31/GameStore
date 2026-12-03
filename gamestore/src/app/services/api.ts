
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://vmi3607581.contaboserver.net/videojuego';

  constructor(private http: HttpClient) {}

  getClientes(): Observable<any> {
    return this.http.get(`${this.apiUrl}/lista`);
  }

  crearCliente(datos: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/nuevo_cliente`, datos);
  }

  getJuegos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/juegos`);
  }

  crearJuego(datos: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/nuevo_juego`, datos);
  }

  getVentas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/ventas`);
  }

  crearVenta(datos: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/nueva_venta`, datos);
  }
}

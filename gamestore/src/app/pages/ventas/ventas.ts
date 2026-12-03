
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.html',
  styleUrl: './ventas.css'
})
export class Ventas implements OnInit {

  ventas: any[] = [];
  clientes: any[] = [];
  juegos: any[] = [];

  cargando = true;
  error = '';
  mensaje = '';
  mostrarFormulario = false;
  enviando = false;

  nuevaVenta = {
    idcliente: '',
    id_juego: '',
    cantidad: 1,
    precio: 0
  };

  constructor(
    private api: ApiService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listarVentas();
    this.listarClientes();
    this.listarJuegos();
  }

  listarVentas(): void {
    this.api.getVentas().subscribe({
      next: (data: any) => {
        this.ventas = Array.isArray(data) ? data : [];
        this.cargando = false;
        this.cd.detectChanges();
      },
      error: (err: any) => {
        console.error('Error al cargar ventas:', err);
        this.error = 'Error al cargar las ventas';
        this.cargando = false;
        this.cd.detectChanges();
      }
    });
  }

  listarClientes(): void {
    this.api.getClientes().subscribe({
      next: (data: any) => {
        this.clientes = Array.isArray(data) ? data : [];
        this.cd.detectChanges();
      },
      error: (err: any) => {
        console.error('Error al cargar clientes:', err);
      }
    });
  }

  listarJuegos(): void {
    this.api.getJuegos().subscribe({
      next: (data: any) => {
        this.juegos = Array.isArray(data) ? data : [];
        this.cd.detectChanges();
      },
      error: (err: any) => {
        console.error('Error al cargar videojuegos:', err);
      }
    });
  }

  seleccionarJuego(): void {
    const juego = this.juegos.find(
      j => String(j.id) === String(this.nuevaVenta.id_juego)
    );

    this.nuevaVenta.precio = juego ? Number(juego.precio) : 0;
  }

  obtenerStock(): number {
    const juego = this.juegos.find(
      j => String(j.id) === String(this.nuevaVenta.id_juego)
    );

    return juego ? Number(juego.stock) : 0;
  }

  hayStock(): boolean {
    return (
      this.obtenerStock() > 0 &&
      Number.isInteger(Number(this.nuevaVenta.cantidad)) &&
      Number(this.nuevaVenta.cantidad) > 0 &&
      Number(this.nuevaVenta.cantidad) <= this.obtenerStock()
    );
  }

  guardarVenta(): void {

    if (this.enviando) {
      return;
    }

    if (!this.hayStock()) {
      this.mensaje = 'No hay suficientes existencias';
      return;
    }

    this.enviando = true;
    this.mensaje = '';

    const datosVenta = {
      idcliente: Number(this.nuevaVenta.idcliente),
      id_juego: Number(this.nuevaVenta.id_juego),
      cantidad: Number(this.nuevaVenta.cantidad),
      precio: Number(this.nuevaVenta.precio),
      total: Number(this.nuevaVenta.precio) * Number(this.nuevaVenta.cantidad),
      estado: 'completada',
      videojuegos: [
        Number(this.nuevaVenta.id_juego)
      ]
    };

    console.log('DATOS ENVIADOS:', datosVenta);

    this.api.crearVenta(datosVenta).subscribe({
      next: (respuesta: any) => {
        console.log('RESPUESTA VENTA:', respuesta);

        this.mensaje = 'Venta registrada correctamente';

        this.limpiarFormulario();
        this.mostrarFormulario = false;

        this.listarVentas();
        this.listarJuegos();

        this.enviando = false;
        this.cd.detectChanges();
      },

      error: (err: any) => {
        console.error('ERROR DEL SERVIDOR:', err);
        console.error('RESPUESTA:', err.error);

        this.mensaje =
          'El servidor devolvió un error. La venta podría haberse guardado. Verifica el listado antes de intentar nuevamente.';

        this.mostrarFormulario = false;

        this.listarVentas();
        this.listarJuegos();

        this.enviando = false;
        this.cd.detectChanges();
      }
    });
  }

  limpiarFormulario(): void {
    this.nuevaVenta = {
      idcliente: '',
      id_juego: '',
      cantidad: 1,
      precio: 0
    };
  }
}


import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-historial',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historial.html',
  styleUrl: './historial.css'
})
export class Historial implements OnInit {

  ventas: any[] = [];
  ventasFiltradas: any[] = [];

  cargando = true;
  error = '';

  busqueda = '';
  fechaSeleccionada = '';

  totalVendido = 0;
  ventasCompletadas = 0;

  constructor(
    private api: ApiService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listarHistorial();
  }

  listarHistorial(): void {
    this.api.getVentas().subscribe({
      next: (data: any) => {
        this.ventas = Array.isArray(data) ? data : [];

        this.ventasFiltradas = [...this.ventas];

        this.calcularResumen();

        this.cargando = false;
        this.cd.detectChanges();
      },
      error: (err: any) => {
        console.error('Error al cargar historial:', err);
        this.error = 'No se pudo cargar el historial de ventas';
        this.cargando = false;
        this.cd.detectChanges();
      }
    });
  }

  calcularResumen(): void {
    this.totalVendido = this.ventas.reduce(
      (total, venta) => total + Number(venta.total || 0),
      0
    );

    this.ventasCompletadas = this.ventas.filter(
      venta => venta.estado === 'completada'
    ).length;
  }

  filtrarVentas(): void {
    this.ventasFiltradas = this.ventas.filter(venta => {

      const texto = this.busqueda.toLowerCase();

      const coincideBusqueda =
        String(venta.id).includes(texto) ||
        String(venta.id_gamer).includes(texto);

      const fecha = String(venta.fecha || '').substring(0, 10);

      const coincideFecha =
        !this.fechaSeleccionada ||
        fecha === this.fechaSeleccionada;

      return coincideBusqueda && coincideFecha;
    });

  }

  limpiarFiltros(): void {
    this.busqueda = '';
    this.fechaSeleccionada = '';
    this.ventasFiltradas = [...this.ventas];
  }

}

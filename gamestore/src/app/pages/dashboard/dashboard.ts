
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  videojuegos: any[] = [];
  clientes: any[] = [];
  ventas: any[] = [];

  cargando = true;
  error = '';

  constructor(
    private api: ApiService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarDashboard();
  }

  cargarDashboard(): void {
    let respuestas = 0;

    const finalizarCarga = () => {
      respuestas++;

      if (respuestas === 3) {
        this.cargando = false;
        this.cd.detectChanges();
      }
    };

    this.api.getJuegos().subscribe({
      next: (data: any) => {
        this.videojuegos = Array.isArray(data) ? data : [];
        finalizarCarga();
      },
      error: (err: any) => {
        console.error('Error al cargar videojuegos:', err);
        this.error = 'No se pudieron cargar algunos datos';
        finalizarCarga();
      }
    });

    this.api.getClientes().subscribe({
      next: (data: any) => {
        this.clientes = Array.isArray(data) ? data : [];
        finalizarCarga();
      },
      error: (err: any) => {
        console.error('Error al cargar clientes:', err);
        this.error = 'No se pudieron cargar algunos datos';
        finalizarCarga();
      }
    });

    this.api.getVentas().subscribe({
      next: (data: any) => {
        this.ventas = Array.isArray(data) ? data : [];
        finalizarCarga();
      },
      error: (err: any) => {
        console.error('Error al cargar ventas:', err);
        this.error = 'No se pudieron cargar algunos datos';
        finalizarCarga();
      }
    });
  }

  get ingresos(): number {
    return this.ventas.reduce(
      (total, venta) => total + Number(venta.total || 0),
      0
    );
  }

  get ventasCompletadas(): number {
    return this.ventas.filter(
      venta => venta.estado === 'completada'
    ).length;
  }

  get juegosBajoStock(): any[] {
    return this.videojuegos.filter(
      juego => Number(juego.stock) <= 5
    );
  }

  get ultimasVentas(): any[] {
    return [...this.ventas]
      .sort((a, b) =>
        new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
      )
      .slice(0, 5);
  }

  actualizar(): void {
    this.cargando = true;
    this.error = '';
    this.cargarDashboard();
  }
}

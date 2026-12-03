
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css'
})
export class Clientes implements OnInit {

  clientes: any[] = [];
  cargando = true;
  error = '';
  mostrarFormulario = false;
  mensaje = '';

  nuevoCliente = {
    nombre: '',
    apellido: '',
    telefono: '',
    email: ''
  };

  constructor(
    private api: ApiService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listarClientes();
  }

  listarClientes(): void {
    this.api.getClientes().subscribe({
      next: (data: any) => {
        this.clientes = Array.isArray(data) ? data : [];
        this.cargando = false;
        this.cd.detectChanges();
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar los clientes';
        this.cargando = false;
        this.cd.detectChanges();
      }
    });
  }

  guardarCliente(): void {
    this.api.crearCliente(this.nuevoCliente).subscribe({
      next: (respuesta: any) => {
        this.mensaje = 'Cliente registrado correctamente';

        this.nuevoCliente = {
          nombre: '',
          apellido: '',
          telefono: '',
          email: ''
        };

        this.mostrarFormulario = false;
        this.listarClientes();
        this.cd.detectChanges();
      },
      error: (err: any) => {
        console.error(err);
        this.mensaje = 'Error al registrar el cliente';
        this.cd.detectChanges();
      }
    });
  }
}

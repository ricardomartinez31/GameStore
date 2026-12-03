
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-videojuegos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './videojuegos.html',
  styleUrl: './videojuegos.css'
})
export class Videojuegos implements OnInit {

  juegos: any[] = [];
  cargando = true;
  error = '';
  mostrarFormulario = false;
  mensaje = '';

  nuevoJuego = {
    nombre: '',
    plataforma: '',
    genero: '',
    precio: 0,
    stock: 0
  };

  constructor(
    private api: ApiService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listarJuegos();
  }

  listarJuegos(): void {
    this.api.getJuegos().subscribe({
      next: (data: any) => {
        this.juegos = Array.isArray(data) ? data : [];
        this.cargando = false;
        this.cd.detectChanges();
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al conectar con el servidor';
        this.cargando = false;
        this.cd.detectChanges();
      }
    });
  }

  guardarJuego(): void {
    this.api.crearJuego(this.nuevoJuego).subscribe({
      next: (respuesta: any) => {
        this.mensaje = 'Videojuego registrado correctamente';
        this.nuevoJuego = {
          nombre: '',
          plataforma: '',
          genero: '',
          precio: 0,
          stock: 0
        };

        this.mostrarFormulario = false;
        this.listarJuegos();
        this.cd.detectChanges();
      },
      error: (err: any) => {
        console.error(err);
        this.mensaje = 'Error al registrar el videojuego';
        this.cd.detectChanges();
      }
    });
  }
}

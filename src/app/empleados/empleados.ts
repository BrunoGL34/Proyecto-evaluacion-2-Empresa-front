import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpleadoService } from './empleado.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './empleados.html',
  styleUrls: ['./empleados.scss']
})
export class EmpleadosComponent implements OnInit {
  private empleadoService = inject(EmpleadoService);
  empleados: any[] = [];
  filtro: string = '';

  ngOnInit(): void {
    this.empleadoService.getEmpleados().subscribe(data => {
      this.empleados = data;
    });
  }

  get empleadosFiltrados(): any[] {
    return this.empleados.filter(e =>
      e.nombre.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

  eliminar(id: number): void {
    this.empleadoService.deleteEmpleado(id).subscribe(() => {
      this.empleados = this.empleados.filter(e => e.id !== id);
    });
  }
}
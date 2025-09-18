import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EmpleadoService } from '../empleados/empleado.service';
import { AreaService } from '../areas/area.service';

@Component({
  selector: 'app-empleado-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './empleado-form.html',
  styleUrls: ['./empleado-form.scss']
})
export class EmpleadoFormComponent implements OnInit {
  private empleadoService = inject(EmpleadoService);
  private areaService = inject(AreaService);
  private fb = inject(FormBuilder);

  formulario = this.fb.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    areaId: [null, Validators.required]
  });

  areas: any[] = [];

  ngOnInit(): void {
    this.areaService.getAreas().subscribe((areas: any[]) => {
  this.areas = areas;
});
  }

  guardar(): void {
    if (this.formulario.valid) {
      this.empleadoService.createEmpleado(this.formulario.value).subscribe(() => {
        alert('Empleado guardado correctamente');
        this.formulario.reset();
      });
    }
  }
}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {
  private baseUrl = 'http://localhost:9999/empleados';

  constructor(private http: HttpClient) {}

  // Obtener todos los empleados
  getEmpleados(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  // Obtener detalle de un empleado por ID
  getDetalle(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/detalle/${id}`);
  }

  // Crear un nuevo empleado
  createEmpleado(dto: any): Observable<any> {
    return this.http.post(this.baseUrl, dto);
  }

  // Actualizar un empleado existente
  updateEmpleado(id: number, dto: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, dto);
  }

  // Eliminar un empleado por ID
  deleteEmpleado(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
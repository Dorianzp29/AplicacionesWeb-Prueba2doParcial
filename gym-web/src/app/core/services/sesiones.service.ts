import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';


export interface Sesion { sesionId?: number; miembroId: number; entrenadorId: number; fechaHora: string; duracionMin: number; tipo: string; estado: string; notas?: string; }


@Injectable({ providedIn: 'root' })
export class SesionesService {
private base = environment.api + '/sesiones';
constructor(private http: HttpClient) {}
list(params?: any) { return this.http.get<Sesion[]>(this.base, { params }); }
create(s: Sesion) { return this.http.post<Sesion>(this.base, s); }
setEstado(id: number, estado: string) { return this.http.patch(this.base + `/${id}/estado`, JSON.stringify(estado), { headers: { 'Content-Type': 'application/json' } }); }
delete(id: number) { return this.http.delete(this.base + `/${id}`); }
}
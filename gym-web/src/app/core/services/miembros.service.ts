import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';


export interface Miembro { miembroId?: number; nombre: string; apellido: string; fechaNacimiento: string; tipoMembresia: string; }


@Injectable({ providedIn: 'root' })
export class MiembrosService {
private base = environment.api + '/miembros';
constructor(private http: HttpClient) {}
list() { return this.http.get<Miembro[]>(this.base); }
create(m: Miembro) { return this.http.post<Miembro>(this.base, m); }
}
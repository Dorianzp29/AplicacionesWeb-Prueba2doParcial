import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';


export interface Entrenador { entrenadorId?: number; nombre: string; especialidad: string; telefono: string; email: string; }


@Injectable({ providedIn: 'root' })
export class EntrenadoresService {
private base = environment.api + '/entrenadores';
constructor(private http: HttpClient) {}
list() { return this.http.get<Entrenador[]>(this.base); }
create(e: Entrenador) { return this.http.post<Entrenador>(this.base, e); }
}
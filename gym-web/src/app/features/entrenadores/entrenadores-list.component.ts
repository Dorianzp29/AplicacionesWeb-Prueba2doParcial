import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';              
import { EntrenadoresService, Entrenador } from '../../core/services/entrenadores.service';

@Component({
  standalone: true,
  selector: 'app-entrenadores-list',
  imports: [CommonModule, FormsModule],                     
  template: `
    <h2>Entrenadores</h2>
    <form (ngSubmit)="add()">
      <input placeholder="Nombre" [(ngModel)]="nuevo.nombre" name="n" required>
      <input placeholder="Especialidad" [(ngModel)]="nuevo.especialidad" name="e">
      <input placeholder="Teléfono" [(ngModel)]="nuevo.telefono" name="t">
      <input placeholder="Email" [(ngModel)]="nuevo.email" name="m">
      <button>Agregar</button>
    </form>
    <ul>
      <li *ngFor="let e of lista">{{e.entrenadorId}} - {{e.nombre}} ({{e.especialidad}})</li>
    </ul>
  `
})
export class EntrenadoresListComponent {
  lista: Entrenador[] = [];
  nuevo: Entrenador = { nombre:'', especialidad:'', telefono:'', email:'' };
  constructor(private svc: EntrenadoresService){ this.load(); }
  load(){ this.svc.list().subscribe(r => this.lista = r); }
  add(){ this.svc.create(this.nuevo).subscribe(_ => { this.nuevo = { nombre:'', especialidad:'', telefono:'', email:'' }; this.load(); }); }
}
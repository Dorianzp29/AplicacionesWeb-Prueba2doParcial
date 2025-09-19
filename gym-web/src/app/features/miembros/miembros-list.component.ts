import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';               
import { MiembrosService, Miembro } from '../../core/services/miembros.service';

@Component({
  standalone: true,
  selector: 'app-miembros-list',
  imports: [CommonModule, FormsModule],                     
  template: `
    <h2>Miembros</h2>
    <form (ngSubmit)="add()">
      <input placeholder="Nombre" [(ngModel)]="nuevo.nombre" name="n" required>
      <input placeholder="Apellido" [(ngModel)]="nuevo.apellido" name="a" required>
      <input type="date" [(ngModel)]="nuevo.fechaNacimiento" name="f" required>
      <select [(ngModel)]="nuevo.tipoMembresia" name="t">
        <option value="Mensual">Mensual</option>
        <option value="Trimestral">Trimestral</option>
        <option value="Anual">Anual</option>
      </select>
      <button>Agregar</button>
    </form>
    <ul>
      <li *ngFor="let m of lista">{{m.miembroId}} - {{m.nombre}} {{m.apellido}} ({{m.tipoMembresia}})</li>
    </ul>
  `
})
export class MiembrosListComponent {
  lista: Miembro[] = [];
  nuevo: Miembro = { nombre: '', apellido: '', fechaNacimiento: '', tipoMembresia: 'Mensual' };
  constructor(private svc: MiembrosService){ this.load(); }
  load(){ this.svc.list().subscribe(r => this.lista = r); }
  add(){ this.svc.create(this.nuevo).subscribe(_ => { this.nuevo = { nombre:'', apellido:'', fechaNacimiento:'', tipoMembresia:'Mensual' }; this.load(); }); }
}

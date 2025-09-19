import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SesionesService, Sesion } from '../../core/services/sesiones.service';
import { MiembrosService, Miembro } from '../../core/services/miembros.service';
import { EntrenadoresService, Entrenador } from '../../core/services/entrenadores.service';

@Component({
  standalone: true,
  selector: 'app-sesiones-list',
  imports: [CommonModule, FormsModule],
  template: `
  <h2>Sesiones</h2>

  <!-- ALTAS RÁPIDAS -->
  <section style="display:grid; gap:1rem; max-width:720px; margin:.5rem 0 1rem">
    <!-- Nuevo Miembro -->
    <details>
      <summary style="cursor:pointer"><strong>+ Nuevo miembro</strong></summary>
      <form (ngSubmit)="addMiembro()" style="display:grid; gap:.5rem; margin-top:.5rem">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:.5rem">
          <input placeholder="Nombre" [(ngModel)]="nuevoMiembro.nombre" name="mn" required>
          <input placeholder="Apellido" [(ngModel)]="nuevoMiembro.apellido" name="ma" required>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:.5rem">
          <input type="date" [(ngModel)]="nuevoMiembro.fechaNacimiento" name="mf" required>
          <select [(ngModel)]="nuevoMiembro.tipoMembresia" name="mt">
            <option>Mensual</option><option>Trimestral</option><option>Anual</option>
          </select>
        </div>
        <button>Guardar miembro</button>
      </form>
    </details>

    <!-- Nuevo Entrenador -->
    <details>
      <summary style="cursor:pointer"><strong>+ Nuevo entrenador</strong></summary>
      <form (ngSubmit)="addEntrenador()" style="display:grid; gap:.5rem; margin-top:.5rem">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:.5rem">
          <input placeholder="Nombre" [(ngModel)]="nuevoEntrenador.nombre" name="en" required>
          <input placeholder="Especialidad" [(ngModel)]="nuevoEntrenador.especialidad" name="ee">
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:.5rem">
          <input placeholder="Teléfono" [(ngModel)]="nuevoEntrenador.telefono" name="et">
          <input placeholder="Email" [(ngModel)]="nuevoEntrenador.email" name="em">
        </div>
        <button>Guardar entrenador</button>
      </form>
    </details>
  </section>

  <!-- FORM NUEVA SESIÓN -->
  <form (ngSubmit)="add()" style="display:grid; gap:.5rem; max-width:720px">
    <label>Miembro</label>
    <select [(ngModel)]="nuevo.miembroId" name="miembroId" required>
      <option [ngValue]="null" disabled>Selecciona un miembro</option>
      <option *ngFor="let m of miembros" [ngValue]="m.miembroId">
        {{m.miembroId}} - {{m.nombre}} {{m.apellido}}
      </option>
    </select>

    <label>Entrenador</label>
    <select [(ngModel)]="nuevo.entrenadorId" name="entrenadorId" required>
      <option [ngValue]="null" disabled>Selecciona un entrenador</option>
      <option *ngFor="let e of entrenadores" [ngValue]="e.entrenadorId">
        {{e.entrenadorId}} - {{e.nombre}} ({{e.especialidad}})
      </option>
    </select>

    <label>Fecha y hora</label>
    <input type="datetime-local" [(ngModel)]="nuevo.fechaHora" name="fechaHora" required>

    <label>Duración (min)</label>
    <input type="number" [(ngModel)]="nuevo.duracionMin" name="duracionMin" min="15" step="15" required>

    <label>Tipo</label>
    <select [(ngModel)]="nuevo.tipo" name="tipo">
      <option>Personal</option><option>Grupo</option>
    </select>

    <label>Estado</label>
    <select [(ngModel)]="nuevo.estado" name="estado">
      <option>Programada</option><option>Completada</option><option>Cancelada</option>
    </select>

    <label>Notas</label>
    <input placeholder="Opcional" [(ngModel)]="nuevo.notas" name="notas">

    <button>Programar</button>
  </form>

  <hr />

  <!-- LISTA -->
  <ul>
    <li *ngFor="let s of lista">
      #{{s.sesionId}} — {{nombreMiembro(s.miembroId)}} con {{nombreEntrenador(s.entrenadorId)}}
      @ {{formatFecha(s.fechaHora)}} ({{s.duracionMin}}m) — {{s.estado}}
      <button (click)="estado(s,'Completada')">Completar</button>
      <button (click)="estado(s,'Cancelada')">Cancelar</button>
      <button (click)="del(s)">Eliminar</button>
    </li>
  </ul>
  `
})
export class SesionesListComponent {
  // data
  lista: Sesion[] = [];
  miembros: Miembro[] = [];
  entrenadores: Entrenador[] = [];

  // mapas id -> nombre
  miembrosMap = new Map<number, string>();
  entrenadoresMap = new Map<number, string>();

  // form sesión
  nuevo: Sesion = {
    miembroId: null as any,
    entrenadorId: null as any,
    fechaHora: '',
    duracionMin: 60,
    tipo: 'Personal',
    estado: 'Programada',
    notas: ''
  };

  // altas rápidas
  nuevoMiembro: Miembro = { nombre:'', apellido:'', fechaNacimiento:'', tipoMembresia:'Mensual' };
  nuevoEntrenador: Entrenador = { nombre:'', especialidad:'', telefono:'', email:'' };

  constructor(
    private svc: SesionesService,
    private mSvc: MiembrosService,
    private eSvc: EntrenadoresService
  ){
    this.load();
    // cargar miembros + map
    this.mSvc.list().subscribe(r => {
      this.miembros = r;
      this.miembrosMap = new Map(
        r.filter(x => x.miembroId != null).map(x => [x.miembroId!, `${x.nombre} ${x.apellido}`])
      );
    });
    // cargar entrenadores + map
    this.eSvc.list().subscribe(r => {
      this.entrenadores = r;
      this.entrenadoresMap = new Map(
        r.filter(x => x.entrenadorId != null).map(x => [x.entrenadorId!, x.nombre])
      );
    });
  }

  load(){ this.svc.list().subscribe(r => this.lista = r); }

  // crear sesión
  add(){
    if(!this.nuevo.miembroId || !this.nuevo.entrenadorId){ alert('Selecciona miembro y entrenador'); return; }
    this.svc.create(this.nuevo).subscribe({
      next: _ => {
        this.nuevo = { miembroId:null as any, entrenadorId:null as any, fechaHora:'', duracionMin:60, tipo:'Personal', estado:'Programada' };
        this.load();
      },
      error: err => {
        if (err.status===409) alert(err.error);
        else if (err.status===400) alert(err.error);
        else alert('Error al guardar');
      }
    });
  }

  // alta rápida miembro
  addMiembro(){
    if(!this.nuevoMiembro.nombre || !this.nuevoMiembro.apellido || !this.nuevoMiembro.fechaNacimiento){
      alert('Completa nombre, apellido y fecha'); return;
    }
    this.mSvc.create(this.nuevoMiembro).subscribe(m => {
      this.miembros.push(m);
      this.miembrosMap.set(m.miembroId!, `${m.nombre} ${m.apellido}`);
      this.nuevo.miembroId = m.miembroId!;
      this.nuevoMiembro = { nombre:'', apellido:'', fechaNacimiento:'', tipoMembresia:'Mensual' };
    });
  }

  // alta rápida entrenador
  addEntrenador(){
    if(!this.nuevoEntrenador.nombre){ alert('Nombre del entrenador requerido'); return; }
    this.eSvc.create(this.nuevoEntrenador).subscribe(e => {
      this.entrenadores.push(e);
      this.entrenadoresMap.set(e.entrenadorId!, e.nombre);
      this.nuevo.entrenadorId = e.entrenadorId!;
      this.nuevoEntrenador = { nombre:'', especialidad:'', telefono:'', email:'' };
    });
  }

  // acciones
  estado(s: Sesion, est: string){ if(!s.sesionId) return; this.svc.setEstado(s.sesionId, est).subscribe(_ => this.load()); }
  del(s: Sesion){ if(!s.sesionId) return; this.svc.delete(s.sesionId).subscribe(_ => this.load()); }

  // helpers visuales
  nombreMiembro(id: number){ return this.miembrosMap.get(id) ?? `M:${id}`; }
  nombreEntrenador(id: number){ return this.entrenadoresMap.get(id) ?? `E:${id}`; }
  formatFecha(iso: string){ return iso?.replace('T', ' '); }
}


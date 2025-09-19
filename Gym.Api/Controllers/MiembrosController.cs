using Gym.Api.Dtos;
using Gym.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;


namespace Gym.Api.Controllers;


[ApiController]
[Route("api/miembros")]
public class MiembrosController : ControllerBase {
private readonly GymDbContext _db;
public MiembrosController(GymDbContext db) => _db = db;


[HttpGet]
public async Task<IEnumerable<MiembroDto>> Get() => await _db.Miembros.AsNoTracking()
.Select(m => new MiembroDto(m.MiembroId, m.Nombre, m.Apellido, m.FechaNacimiento, m.TipoMembresia))
.ToListAsync();


[HttpGet("{id:int}")]
public async Task<ActionResult<MiembroDto>> Get(int id) {
var m = await _db.Miembros.FindAsync(id);
return m is null ? NotFound() : new MiembroDto(m.MiembroId, m.Nombre, m.Apellido, m.FechaNacimiento, m.TipoMembresia);
}


[HttpPost]
public async Task<ActionResult<MiembroDto>> Post(MiembroDto dto) {
var m = new Miembro { Nombre = dto.Nombre, Apellido = dto.Apellido, FechaNacimiento = dto.FechaNacimiento, TipoMembresia = dto.TipoMembresia };
_db.Add(m); await _db.SaveChangesAsync();
return CreatedAtAction(nameof(Get), new { id = m.MiembroId }, new MiembroDto(m.MiembroId, m.Nombre, m.Apellido, m.FechaNacimiento, m.TipoMembresia));
}


[HttpPut("{id:int}")]
public async Task<IActionResult> Put(int id, MiembroDto dto) {
if (id != dto.MiembroId) return BadRequest();
var m = await _db.Miembros.FindAsync(id); if (m is null) return NotFound();
m.Nombre = dto.Nombre; m.Apellido = dto.Apellido; m.FechaNacimiento = dto.FechaNacimiento; m.TipoMembresia = dto.TipoMembresia;
await _db.SaveChangesAsync();
return NoContent();
}


[HttpDelete("{id:int}")]
public async Task<IActionResult> Delete(int id) {
var m = await _db.Miembros.FindAsync(id); if (m is null) return NotFound();
_db.Remove(m); await _db.SaveChangesAsync();
return NoContent();
}
}
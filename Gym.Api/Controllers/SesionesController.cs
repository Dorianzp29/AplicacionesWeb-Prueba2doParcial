using Gym.Api.Dtos;
using Gym.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;


namespace Gym.Api.Controllers;


[ApiController]
[Route("api/sesiones")]
public class SesionesController : ControllerBase {
private readonly GymDbContext _db;
public SesionesController(GymDbContext db) => _db = db;


[HttpGet]
public async Task<IEnumerable<SesionDto>> Get([FromQuery] int? miembroId, [FromQuery] int? entrenadorId, [FromQuery] DateTime? desde, [FromQuery] DateTime? hasta) {
var q = _db.Sesiones.AsQueryable();
if (miembroId.HasValue) q = q.Where(s => s.MiembroId == miembroId);
if (entrenadorId.HasValue) q = q.Where(s => s.EntrenadorId == entrenadorId);
if (desde.HasValue) q = q.Where(s => s.FechaHora >= desde);
if (hasta.HasValue) q = q.Where(s => s.FechaHora < hasta);
return await q.AsNoTracking().OrderBy(s => s.FechaHora)
.Select(s => new SesionDto(s.SesionId, s.MiembroId, s.EntrenadorId, s.FechaHora, s.DuracionMin, s.Tipo, s.Estado, s.Notas))
.ToListAsync();
}


[HttpPost]
public async Task<ActionResult<SesionDto>> Post(SesionDto dto)
{
   
    if (!await _db.Entrenadores.AnyAsync(e => e.EntrenadorId == dto.EntrenadorId))
        return BadRequest("EntrenadorId inválido.");
    if (!await _db.Miembros.AnyAsync(m => m.MiembroId == dto.MiembroId))
        return BadRequest("MiembroId inválido.");

   
    bool choque = await _db.Sesiones.AnyAsync(s =>
        s.EntrenadorId == dto.EntrenadorId &&
        s.Estado != "Cancelada" &&
        s.FechaHora < dto.FechaHora.AddMinutes(dto.DuracionMin) &&
        dto.FechaHora < s.FechaHora.AddMinutes(s.DuracionMin));
    if (choque) return Conflict("El entrenador ya tiene una sesión en ese horario.");

    var s = new SesionEntrenamiento {
        MiembroId = dto.MiembroId, EntrenadorId = dto.EntrenadorId,
        FechaHora = dto.FechaHora, DuracionMin = dto.DuracionMin,
        Tipo = dto.Tipo, Estado = dto.Estado, Notas = dto.Notas
    };
    _db.Add(s);
    await _db.SaveChangesAsync();

    dto = dto with { SesionId = s.SesionId };
    return CreatedAtAction(nameof(Get), new { id = s.SesionId }, dto);
}

var s = new SesionEntrenamiento {
MiembroId = dto.MiembroId, EntrenadorId = dto.EntrenadorId, FechaHora = dto.FechaHora,
DuracionMin = dto.DuracionMin, Tipo = dto.Tipo, Estado = dto.Estado, Notas = dto.Notas
};
_db.Add(s); await _db.SaveChangesAsync();
dto = dto with { SesionId = s.SesionId };
return CreatedAtAction(nameof(Get), new { id = s.SesionId }, dto);
}


[HttpPatch("{id:int}/estado")]
public async Task<IActionResult> CambiarEstado(int id, [FromBody] string estado) {
var s = await _db.Sesiones.FindAsync(id); if (s is null) return NotFound();
s.Estado = estado; await _db.SaveChangesAsync();
return NoContent();
}


[HttpDelete("{id:int}")]
public async Task<IActionResult> Delete(int id) {
var s = await _db.Sesiones.FindAsync(id); if (s is null) return NotFound();
_db.Remove(s); await _db.SaveChangesAsync();
return NoContent();
}
}
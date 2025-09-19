using Gym.Api.Dtos;
using Gym.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;


namespace Gym.Api.Controllers;


[ApiController]
[Route("api/entrenadores")]
public class EntrenadoresController : ControllerBase {
private readonly GymDbContext _db;
public EntrenadoresController(GymDbContext db) => _db = db;


[HttpGet]
public Task<List<EntrenadorDto>> Get() => _db.Entrenadores.AsNoTracking()
.Select(e => new EntrenadorDto(e.EntrenadorId, e.Nombre, e.Especialidad, e.Telefono, e.Email))
.ToListAsync();


[HttpPost]
public async Task<ActionResult<EntrenadorDto>> Post(EntrenadorDto dto) {
var e = new Entrenador { Nombre = dto.Nombre, Especialidad = dto.Especialidad, Telefono = dto.Telefono, Email = dto.Email };
_db.Add(e); await _db.SaveChangesAsync();
return CreatedAtAction(nameof(Get), new { id = e.EntrenadorId }, new EntrenadorDto(e.EntrenadorId, e.Nombre, e.Especialidad, e.Telefono, e.Email));
}
}
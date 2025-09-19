using Gym.Api.Models;
using Microsoft.EntityFrameworkCore;


namespace Gym.Api;
public class GymDbContext : DbContext {
public GymDbContext(DbContextOptions<GymDbContext> opt) : base(opt) { }
public DbSet<Miembro> Miembros => Set<Miembro>();
public DbSet<Entrenador> Entrenadores => Set<Entrenador>();
public DbSet<SesionEntrenamiento> Sesiones => Set<SesionEntrenamiento>();


protected override void OnModelCreating(ModelBuilder b) {
b.Entity<Miembro>().ToTable("Miembros").HasKey(x => x.MiembroId);
b.Entity<Entrenador>().ToTable("Entrenadores").HasKey(x => x.EntrenadorId);
b.Entity<SesionEntrenamiento>().ToTable("SesionesEntrenamiento").HasKey(x => x.SesionId);


b.Entity<SesionEntrenamiento>()
.HasOne(s => s.Miembro).WithMany(m => m.Sesiones).HasForeignKey(s => s.MiembroId)
.OnDelete(DeleteBehavior.Restrict);
b.Entity<SesionEntrenamiento>()
.HasOne(s => s.Entrenador).WithMany(e => e.Sesiones).HasForeignKey(s => s.EntrenadorId)
.OnDelete(DeleteBehavior.Restrict);


b.Entity<SesionEntrenamiento>().HasIndex(s => new { s.EntrenadorId, s.FechaHora });
b.Entity<SesionEntrenamiento>().HasIndex(s => new { s.MiembroId, s.FechaHora });
}
}
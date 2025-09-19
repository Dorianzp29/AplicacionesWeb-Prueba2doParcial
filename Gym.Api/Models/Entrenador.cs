namespace Gym.Api.Models;
public class Entrenador {
public int EntrenadorId { get; set; }
public string Nombre { get; set; } = null!;
public string Especialidad { get; set; } = string.Empty;
public string Telefono { get; set; } = string.Empty;
public string Email { get; set; } = string.Empty;
public ICollection<SesionEntrenamiento> Sesiones { get; set; } = new List<SesionEntrenamiento>();
}
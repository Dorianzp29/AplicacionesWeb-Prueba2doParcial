namespace Gym.Api.Models;
public class Miembro {
public int MiembroId { get; set; }
public string Nombre { get; set; } = null!;
public string Apellido { get; set; } = null!;
public DateTime FechaNacimiento { get; set; }
public string TipoMembresia { get; set; } = "Mensual";
public ICollection<SesionEntrenamiento> Sesiones { get; set; } = new List<SesionEntrenamiento>();
}
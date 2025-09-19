namespace Gym.Api.Models;
public class SesionEntrenamiento {
public int SesionId { get; set; }
public int MiembroId { get; set; }
public int EntrenadorId { get; set; }
public DateTime FechaHora { get; set; }
public int DuracionMin { get; set; } = 60;
public string Tipo { get; set; } = "Personal";
public string Estado { get; set; } = "Programada"; 
public string? Notas { get; set; }


public Miembro? Miembro { get; set; }
public Entrenador? Entrenador { get; set; }
}
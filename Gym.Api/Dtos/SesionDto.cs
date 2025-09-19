namespace Gym.Api.Dtos;
public record SesionDto(int SesionId, int MiembroId, int EntrenadorId, DateTime FechaHora, int DuracionMin, string Tipo, string Estado, string? Notas);
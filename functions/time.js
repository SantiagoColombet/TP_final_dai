export const calcularTiempoRestante = (fechaObjetivo, tiempoActual = new Date()) => {
  const diferencia = new Date(fechaObjetivo) - tiempoActual;
  if (diferencia <= 0) return "Tarea expirada";
  const segundos = Math.floor((diferencia / 1000) % 60);
  const minutos = Math.floor((diferencia / 1000 / 60) % 60);
  const horas = Math.floor((diferencia / 1000 / 60 / 60) % 24);
  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  if (dias > 0) {
    return ` ${new Date(fechaObjetivo).toLocaleDateString()} (${dias} día${dias > 1 ? "s" : ""})`;
  } else {
    return ` ${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;
  }
};

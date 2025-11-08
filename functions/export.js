import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";
import { showToast } from "./notify";

export const formatTasksAsTxt = (tasks) => {
  if (!tasks || tasks.length === 0) return "No hay tareas.";
  return tasks
    .map((t, i) =>
      `Tarea ${i + 1}\n` +
      `ID: ${t.id}\n` +
      `Texto: ${t.texto}\n` +
      `Completada: ${t.tareaCompletada ? "sí" : "no"}\n` +
      `Fecha (ISO): ${t.date}\n` +
      `Fecha creación: ${t.fechaCreacion}\n` +
      `---------------------------\n`
    )
    .join("\n");
};

const writeFileAndShare = async (filename, content, mimeType = "text/plain") => {
  try {
    const file = new File(Paths.document, filename);
    await file.write(content);
    const fileUri = file.uri;

    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(fileUri, { mimeType, dialogTitle: "Compartir archivo" });
      showToast("Archivo listo para compartir.");
    } else {
      showToast(`Archivo guardado en: ${fileUri}`);
    }
  } catch (e) {
    console.error("Error al escribir/compartir:", e);
    showToast("Error al exportar archivo.");
  }
};

export const exportAsTxt = async (tasks) => {
  const content = formatTasksAsTxt(tasks);
  const filename = `misTareas_${new Date().toISOString().slice(0, 10)}.txt`;
  await writeFileAndShare(filename, content, "text/plain");
};

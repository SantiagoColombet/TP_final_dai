import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { calcularTiempoRestante } from "../functions/time";

const TaskItem = ({ item, tiempoActual, onEliminar }) => {
  const expirada = new Date(item.date) - tiempoActual <= 0;
  return (
    <View style={styles.item}>
      <View>
        <Text style={styles.texto}>{item.texto}</Text>
        <Text style={styles.subtexto}>{calcularTiempoRestante(item.date, tiempoActual)}</Text>
      </View>
      {expirada ? (
        <TouchableOpacity onPress={() => onEliminar(item.id)} style={styles.botonEliminar}>
          <Text style={styles.textoEliminar}>Eliminar</Text>
        </TouchableOpacity>
      ) : (
        <View style={[styles.botonEliminar, { backgroundColor: "#aaa" }]}>
          <Text style={styles.textoEliminar}>Pend.</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  texto: {
    fontSize: 16,
  },
  subtexto: {
    fontSize: 12,
    color: "#666",
  },
  botonEliminar: {
    backgroundColor: "#dc3545",
    borderRadius: 8,
    paddingHorizontal: 10,
    justifyContent: "center",
    height: 34,
  },
  textoEliminar: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default TaskItem;

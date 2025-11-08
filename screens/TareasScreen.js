import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TextInput, TouchableOpacity, FlatList, Button, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import TaskItem from "../components/TaskItem";
import { exportAsTxt } from "../functions/export";

const TareasScreen = ({
  tarea,
  setTarea,
  canAdd,
  agregarTarea,
  selectedDate,
  isDatePickerVisible,
  showDatePicker,
  hideDatePicker,
  handleConfirm,
  lista,
  eliminarTarea,
  tiempoActual,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>To-Do List</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribí una tarea..."
          value={tarea}
          onChangeText={setTarea}
        />

        <TouchableOpacity
          onPress={agregarTarea}
          style={[styles.botonAgregar, !canAdd && styles.botonDisabled]}
          disabled={!canAdd}
        >
          <Text style={styles.textoAgregar}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.fechaContainer}>
        <Text style={{ marginBottom: 8 }}>
          Fecha elegida: {selectedDate ? selectedDate.toLocaleDateString() : "ninguna"}
        </Text>
        <Button title="Elegir fecha" onPress={showDatePicker} />
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="datetime"
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
        />
      </View>

      <View style={{ flexDirection: "row", gap: 8, marginBottom: 12 }}>
        <TouchableOpacity style={styles.actionButton} onPress={() => exportAsTxt(lista)}>
          <Text style={styles.actionText}>Exportar .txt</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={lista}
        renderItem={({ item }) => (
          <TaskItem item={item} tiempoActual={tiempoActual} onEliminar={eliminarTarea} />
        )}
        keyExtractor={(item) => item.id}
        style={styles.lista}
        contentContainerStyle={{ paddingBottom: 40 }}
      />

      <StatusBar style="auto" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    paddingTop: 60,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  input: {
    backgroundColor: "#fff",
    padding: 10,
    width: 220,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  botonAgregar: {
    marginLeft: 10,
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingHorizontal: 15,
    justifyContent: "center",
    height: 40,
  },
  botonDisabled: {
    opacity: 0.4,
  },
  textoAgregar: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  lista: {
    width: "90%",
    marginTop: 16,
  },
  fechaContainer: {
    width: "90%",
    alignItems: "center",
    marginBottom: 8,
  },
  actionButton: {
    backgroundColor: "#333",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
  },
  actionText: {
    color: "#fff",
    fontWeight: "600",
  },
});

export default TareasScreen;

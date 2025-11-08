import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, FlatList, StyleSheet } from "react-native";

const HistorialScreen = ({ eliminadas }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Historial</Text>
      <FlatList
        data={eliminadas}
        keyExtractor={(item) => item.id}
        style={styles.lista}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.texto}>{item.texto}</Text>
              <Text style={styles.subtexto}>
                Eliminada: {new Date(item.fechaEliminacion).toLocaleString()}
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.subtexto}>No hay tareas eliminadas.</Text>}
      />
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
  lista: {
    width: "90%",
    marginTop: 16,
  },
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
});

export default HistorialScreen;

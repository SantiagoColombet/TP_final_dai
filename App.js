// App.js
import React, { useState, useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";
import { useAudioPlayer } from "expo-audio";
import * as Haptics from "expo-haptics";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import TareasScreen from "./screens/TareasScreen";
import HistorialScreen from "./screens/HistorialScreen";

const sonido = require("./assets/sounds/CLING.mp3");

export default function App() {
  const [tarea, setTarea] = useState("");
  const [lista, setLista] = useState([]);
  const [eliminadas, setEliminadas] = useState([]);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [tiempoActual, setTiempoActual] = useState(new Date());

  const canAdd = tarea.trim() !== "" && selectedDate !== null;

  let play;
  try {
    play = useAudioPlayer(sonido);
  } catch (e) {
    play = null;
    console.warn("useAudioPlayer no disponible:", e);
  }

  useEffect(() => {
    const timer = setInterval(() => setTiempoActual(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    lista.forEach((t) => {
      const diferencia = new Date(t.date) - tiempoActual;
      if (diferencia <= 0 && !t.sonidoTerminado) {
        if (play && typeof play.seekTo === "function" && typeof play.play === "function") {
          try {
            play.seekTo(0);
            play.play();
          } catch (e) {
            console.warn("Error al reproducir sonido:", e);
          }
        }
        setLista((prev) => prev.map((item) => (item.id === t.id ? { ...item, sonidoTerminado: true } : item)));
      }
    });
  }, [tiempoActual, lista]);

  const eliminarTarea = (id) =>
    setLista((prev) => {
      const removed = prev.find((i) => i.id === id);
      const next = prev.filter((i) => i.id !== id);
      if (removed) {
        setEliminadas((hist) => [{ ...removed, fechaEliminacion: new Date().toISOString() }, ...hist]);
      }
      return next;
    });

  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);
  const handleConfirm = (date) => {
    setSelectedDate(date);
    hideDatePicker();
  };

  const agregarTarea = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (tarea.trim() === "" || !selectedDate) return;
    const nuevaTarea = {
      id: uuidv4(),
      texto: tarea.trim(),
      tareaCompletada: false,
      date: selectedDate.toISOString(),
      fechaCreacion: new Date().toISOString(),
      sonidoTerminado: false,
    };
    setLista((prev) => [...prev, nuevaTarea]);
    setTarea("");
    setSelectedDate(null);
  };

  const Tab = createBottomTabNavigator();

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: "#007bff" }}>
          <Tab.Screen
            name="Tareas"
            options={{
              tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />,
            }}
          >
            {() => (
              <TareasScreen
                tarea={tarea}
                setTarea={setTarea}
                canAdd={canAdd}
                agregarTarea={agregarTarea}
                selectedDate={selectedDate}
                isDatePickerVisible={isDatePickerVisible}
                showDatePicker={showDatePicker}
                hideDatePicker={hideDatePicker}
                handleConfirm={handleConfirm}
                lista={lista}
                eliminarTarea={eliminarTarea}
                tiempoActual={tiempoActual}
              />
            )}
          </Tab.Screen>
          <Tab.Screen
            name="Historial"
            options={{
              tabBarIcon: ({ color, size }) => <Ionicons name="time" size={size} color={color} />,
            }}
          >
            {() => <HistorialScreen eliminadas={eliminadas} />}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

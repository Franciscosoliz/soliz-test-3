import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import MenuButton from "../src/components/MenuButton";

export default function MenuScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Restaurant QuickServe</Text>
      <Text style={styles.subtitle}>Cálculos rápidos + catálogo</Text>

      <View style={{ gap: 12, marginTop: 14 }}>

        <MenuButton
          title="1) Menú del día (API)"
          subtitle="Lista menu"
          onPress={() => router.push("/products")}
        />

        <MenuButton
          title="2) Cuenta rápida"
          subtitle="Consumo"
          onPress={() => router.push("/math-consumo")}
        />

        <MenuButton
          title="3) Combo familiar"
          subtitle="Combo"
          onPress={() => router.push("/math-combo")}
        />
      </View>

      <Text style={styles.note}>
        Tip: Cada pantalla practica estado, inputs y cálculos simples.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f6f7fb" },
  title: { fontSize: 24, fontWeight: "900" },
  subtitle: { marginTop: 4, color: "#555", fontWeight: "700" },
  note: { marginTop: 18, color: "#1976d2", fontWeight: "800" },
});
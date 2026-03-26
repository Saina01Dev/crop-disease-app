import { StyleSheet, Text, View, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Result() {
  const { image, disease } = useLocalSearchParams();

  useEffect(() => {
    const saveHistory = async () => {
      try {
        const existing = await AsyncStorage.getItem("history");
        let history = existing ? JSON.parse(existing) : [];

        history.push({
          image,
          disease,
          date: new Date().toLocaleString(),
        });

        await AsyncStorage.setItem("history", JSON.stringify(history));
      } catch (e) {
        console.log("Save error", e);
      }
    };

    saveHistory();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detection Result</Text>

      <Image source={{ uri: image }} style={styles.image} />

      <Text style={styles.result}>Disease: {disease}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 10,
    marginBottom: 20,
  },
  result: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import axios from "axios";

export default function Upload() {
  const [image, setImage] = useState(null);
  const router = useRouter();

  // pick from gallery
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // open camera
  const openCamera = async () => {
    let result = await ImagePicker.launchCameraAsync({
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // AI detect function
  const detectDisease = async () => {
    if (!image) return;

    const formData = new FormData();
    formData.append("image", {
      uri: image,
      name: "leaf.jpg",
      type: "image/jpeg",
    });

    try {
      const response = await axios.post(
        "http://YOUR_IP:5000/predict", // change YOUR_IP
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      router.push({
        pathname: "/result",
        params: {
          image: image,
          disease: response.data.disease,
        },
      });
    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Upload Leaf Image</Text>

      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>🖼 Pick from Gallery</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={openCamera}>
        <Text style={styles.buttonText}>📸 Open Camera</Text>
      </TouchableOpacity>

      {image && (
        <>
          <Image source={{ uri: image }} style={styles.image} />

          <TouchableOpacity
            style={styles.detectButton}
            onPress={detectDisease}
          >
            <Text style={styles.buttonText}>🤖 Detect Disease</Text>
          </TouchableOpacity>
        </>
      )}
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
    fontSize: 20,
    marginBottom: 20,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "green",
    padding: 12,
    marginVertical: 10,
    width: 220,
    borderRadius: 8,
  },
  detectButton: {
    backgroundColor: "#1976d2",
    padding: 12,
    marginTop: 15,
    width: 220,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
  },
  image: {
    width: 250,
    height: 250,
    marginTop: 20,
    borderRadius: 10,
  },
});
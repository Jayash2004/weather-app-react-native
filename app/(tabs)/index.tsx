import * as Location from "expo-location";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const API_KEY = "10bdc23990b3e8251eb9f7e23175fd07";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch weather by city
  const getWeatherByCity = async () => {
    if (!city) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather by GPS location
  const getWeatherByLocation = async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission denied");
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`,
      );
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: darkMode ? "#121212" : "#cce7ff" },
      ]}
    >
      {/* Dark Mode Toggle */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 15,
        }}
      >
        <Text style={{ color: darkMode ? "#fff" : "#000", marginRight: 10 }}>
          {darkMode ? "Dark Mode" : "Light Mode"}
        </Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      <Text style={[styles.title, { color: darkMode ? "#fff" : "#000" }]}>
        🌦 Weather Forecast
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter city name"
        placeholderTextColor={darkMode ? "#aaa" : "#555"}
        value={city}
        onChangeText={setCity}
      />

      <TouchableOpacity style={styles.button} onPress={getWeatherByCity}>
        <Text style={styles.buttonText}>Search City</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.locationBtn]}
        onPress={getWeatherByLocation}
      >
        <Text style={styles.buttonText}>Use My Location</Text>
      </TouchableOpacity>

      {/* Loader */}
      {loading && (
        <ActivityIndicator
          size="large"
          color={darkMode ? "#fff" : "#0066ff"}
          style={{ marginTop: 20 }}
        />
      )}

      {/* Weather Card */}
      {weather && weather.main && !loading && (
        <View
          style={[
            styles.card,
            { backgroundColor: darkMode ? "#1f1f1f" : "#fff" },
          ]}
        >
          <Image
            source={{
              uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`,
            }}
            style={styles.icon}
          />
          <Text style={[styles.city, { color: darkMode ? "#fff" : "#000" }]}>
            {weather.name}
          </Text>
          <Text style={[styles.temp, { color: darkMode ? "#fff" : "#000" }]}>
            {weather.main.temp}°C
          </Text>
          <Text style={[styles.desc, { color: darkMode ? "#fff" : "#000" }]}>
            {weather.weather[0].description}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#0066ff",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  locationBtn: {
    backgroundColor: "#00a86b",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  card: {
    marginTop: 25,
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    elevation: 6,
  },
  icon: {
    width: 100,
    height: 100,
  },
  city: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },
  temp: {
    fontSize: 48,
    fontWeight: "bold",
    marginVertical: 10,
  },
  desc: {
    fontSize: 18,
    textTransform: "capitalize",
  },
});

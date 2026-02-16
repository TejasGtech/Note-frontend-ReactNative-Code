import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Input_Boxs from "../component/Input_Boxs";
import Button from "../component/Button";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const LoginPage = ({ navigation, setToken }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const LoginUser = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        "https://notes-backend-code.onrender.com/api/auth/login",
        { email: email, password: password },
      );
      const storage = await AsyncStorage.setItem("token", res.data.token);
      console.log("storage", storage);
      console.log("token", res.data.token);
      if (!res.data.token) {
        setMessage("Login fail");
      } else {
        setMessage(res.data.message);
        setToken(true);
      }
    } catch (error) {
      setMessage("Login fail");
    }
    setLoading(false);
    setEmail("");
    setPassword("");
    setTimeout(() => setMessage(""), 2000);
  };
  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#171616",
        height: "100%",
      }}
    >
      <SafeAreaView>
        <Text style={{ fontSize: 30, fontWeight: 800, color: "#fff" }}>
          Login Now,
        </Text>
        <Text
          style={{
            fontSize: 20,
            fontWeight: 800,
            marginBottom: 40,
            color: "#fff",
          }}
        >
          Welcome to <Text style={{ color: "#10c844" }}>NoteX</Text>
        </Text>
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <Text style={{ color: "red" }}>{message}</Text>
        </View>
        <Input_Boxs
          input_text={"Enter Email"}
          icon_text={"mail-outline"}
          value_text={email}
          change_text={setEmail}
        />
        <Input_Boxs
          input_text={"Enter Email"}
          icon_text={"lock-open-outline"}
          value_text={password}
          change_text={setPassword}
        />
        <Button
          onPress={LoginUser}
          Button_text={"Login"}
          loading_text={loading}
        />
        <View
          style={{
            flexDirection: "row",
            marginTop: 10,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text numberOfLines={1} style={{ marginRight: 6, color: "#fff" }}>
            I don't have account?
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text
              numberOfLines={1}
              style={{ color: "blue", fontWeight: 900, color: "#42b1f6" }}
            >
              Register
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default LoginPage;

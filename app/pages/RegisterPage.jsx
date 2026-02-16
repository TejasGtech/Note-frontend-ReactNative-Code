import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Input_Boxs from "../component/Input_Boxs";
import Button from "../component/Button";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const RegisterPage = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const RegsiterUser = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        "https://notes-backend-code.onrender.com/api/auth/register",
        {
          username: username,
          email: email,
          password: password,
        },
      );
      await AsyncStorage.setItem("token", res.data.token.toString());
      console.log("token", res.data.token);
      if (!res.data.token) {
        setMessage("Register fail");
      } else {
        setMessage(res.data.message);
        navigation.navigate("Home");
      }
    } catch (error) {
      setMessage("Registration fail");
    }
    setLoading(false);
    setEmail("");
    setPassword("");
    setUsername("");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#171616",
        height: "100%",
        width: "100%",
      }}
    >
      <SafeAreaView>
        <Text
          numberOfLines={1}
          style={{ fontSize: 30, fontWeight: 800, marginTop: 0, color: "#fff" }}
        >
          Registe Now,
        </Text>
        <Text
          numberOfLines={1}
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
          <Text numberOfLines={1} style={{ color: "red" }}>
            {message}
          </Text>
        </View>
        <Input_Boxs
          input_text={"Enter Username"}
          icon_text={"person-outline"}
          value_text={username}
          change_text={setUsername}
        />
        <Input_Boxs
          input_text={"Enter Email"}
          icon_text={"mail-outline"}
          value_text={email}
          change_text={setEmail}
        />
        <Input_Boxs
          input_text={"Enter Email"}
          icon_text={"lock-closed-outline"}
          value_text={password}
          change_text={setPassword}
        />
        <Button
          onPress={RegsiterUser}
          Button_text={"Register"}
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
            I have account?
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text
              numberOfLines={1}
              style={{ color: "#42b1f6", fontWeight: 900 }}
            >
              Login
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default RegisterPage;

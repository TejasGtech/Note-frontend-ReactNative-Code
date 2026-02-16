import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import React, { useState } from "react";
import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Input_Boxs from "../component/Input_Boxs";
import Button from "../component/Button";

const Update = ({ navigation, route }) => {
  const title_fetch = route.params.title;
  const notes_fetch = route.params.notes;
  const id = route.params.id;

  const [title, setTitle] = useState(title_fetch);
  const [notes, setNotes] = useState(notes_fetch);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const UpadetNotes = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem("token");

      const res = await axios.post(
        `https://notes-backend-code.onrender.com/api/note/UpdateTitle/${id}`,
        { title: title },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      const res2 = await axios.post(
        `https://notes-backend-code.onrender.com/api/note/UpdateNotes/${id}`,
        { notes: notes },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setMessage(res2.data.message);

      navigation.navigate("Home");
    } catch (error) {
      setMessage("fail to update");
    }
    setLoading(false);
  };

  const Cancle = () => {
    navigation.navigate("Home");
  };

  return (
    <View>
      <SafeAreaView>
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#171616",
            height: "100%",
          }}
        >
          <Text numberOfLines={1} style={{ color: "yellow",fontSize:15,fontWeight:900 }}>NoteX Update</Text>
          <Text numberOfLines={1} style={{ color: "red" }}>{message}</Text>

          <Input_Boxs
            input_text={"Enter title"}
            icon_text={"create"}
            value_text={title}
            change_text={setTitle}
          />
          <Input_Boxs
            input_text={"Enter notes"}
            icon_text={"reader"}
            value_text={notes}
            change_text={setNotes}
          />
          <Button
            onPress={UpadetNotes}
            Button_text={"Update Notes"}
            loading_text={loading}
          />
          <Button
            onPress={Cancle}
            Button_text={"Cancle"}
            loading_text={loading}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default Update;

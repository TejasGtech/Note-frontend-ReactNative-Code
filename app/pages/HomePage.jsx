import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Input_Boxs from "../component/Input_Boxs";
import axios from "axios";
import Button from "../component/Button";

const HomePage = ({ navigation, setToken }) => {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [data, setData] = useState([]);


  useEffect(() => {
    FetchNotes();
  }, []);

  const CreateNotes = async () => {
    setLoading(true);
    const token = await AsyncStorage.getItem("token");
    try {
      const res = await axios.post(
        "https://notes-backend-code.onrender.com/api/note/CreateNotes",
        { title: title, notes: notes },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setMessage(res.data.message);
      setTitle("");
      setNotes("");
      await FetchNotes();
    } catch (error) {
      setMessage("Fail to create");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 2000);
    }
  };

  const FetchNotes = async () => {
    const token = await AsyncStorage.getItem("token");
    try {
      const res = await axios.get(
        "https://notes-backend-code.onrender.com/api/note/FetchNotes",
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setData(res.data.fetchdata);
      setMessage(res.data.message);
    } catch (error) {
      setMessage("fail to fetch");
    } finally {
      setTimeout(() => setMessage(""), 2000);
    }
  };

  const DeleteNote = async (id) => {
    try {
      const token = await AsyncStorage.getItem("token");

      const res = await axios.get(
        `https://notes-backend-code.onrender.com/api/note/Delete/${id}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setMessage(res.data.message);
      await FetchNotes();
    } catch (error) {
      setMessage("delete fail");
    }
  };

  const Logout = async () => {
    await AsyncStorage.removeItem("token");
    setToken(false);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#171616",
          height: "100%",
        }}
      >
        <View style={{}}>
          <Text
            style={{
              color: "yellow",
              fontSize: 20,
              fontWeight: 900,
              marginLeft: 0,
            }}
          >
            NoteX
          </Text>
          <TouchableOpacity
            onPress={Logout}
            style={{
              backgroundColor: "red",
              widht: 0,
              height: 30,
              borderRadius: 20,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text numberOfLines={1} style={{ color: "#000000", fontWeight: 800 }}>Logout</Text>
          </TouchableOpacity>
        </View>
        <Text numberOfLines={1} style={{ color: "#fff", fontSize: 15, fontWeight: 800 }}>
          Create Notes
        </Text>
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
          onPress={CreateNotes}
          Button_text={"Create"}
          loading_text={loading}
        />
        <Button
          onPress={FetchNotes}
          Button_text={"Refersh"}
          loading_text={loading}
        />

        <View style={{ flex: 1, marginTop: 10 }}>
          <Text numberOfLines={1} style={{ color: "#fff", fontSize: 15, fontWeight: 800 }}>
            Notes
          </Text>
          <FlatList
            data={data}
            renderItem={({ item }) => (
              <View
                style={{
                  justifyContent: "center",
                  backgroundColor: "#3e914d",
                  marginTop: 10,
                  marginBottom: 5,
                  width: 300,
                  height: 100,
                  borderRadius: 30,
                }}
              >
                <Text
                numberOfLines={1}
                  style={{
                    fontWeight: 900,
                    fontSize: 16,
                    marginLeft: 15,
                    color: "#fff",
                  }}
                >
                  Title :{item.title}
                </Text>
                <Text
                numberOfLines={1}
                  style={{
                    fontWeight: 900,
                    fontSize: 16,
                    marginLeft: 15,
                    color: "#fff",
                  }}
                >
                  Notes :{item.notes}
                </Text>
                <View style={{ flexDirection: "row" }}>
                  <TouchableOpacity
                    onPress={() => DeleteNote(item._id)}
                    style={{
                      backgroundColor: "red",
                      width: 100,
                      height: 30,
                      borderRadius: 20,
                      marginLeft: 10,
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: 5,
                    }}
                  >
                    <Text style={{ color: "#fff", fontWeight: 800 }}>
                      Delete
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate("update", {
                        title: item.title,
                        notes: item.notes,
                        id: item._id,
                      })
                    }
                    style={{
                      backgroundColor: "#c7cf71",
                      width: 100,
                      height: 30,
                      borderRadius: 20,
                      marginLeft: 10,
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: 5,
                    }}
                  >
                    <Text style={{ color: "#fff", fontWeight: 800 }}>
                      Update
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            ListEmptyComponent={<Text numberOfLines={1} style={{color:'#fff',fontWeight:800,fontSize:14}}>No notes created</Text>}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HomePage;

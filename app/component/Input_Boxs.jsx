import React from "react";
import { View, Text, TextInput } from "react-native";
import Icons from "@react-native-vector-icons/ionicons";

const Input_Boxs = (props) => {
  return (
    <View
      style={{
        flexDirection: "row",
        borderColor: "#000",
        borderWidth: 0,
        width: 300,
        borderRadius: 20,
        shadowColor: "#000",
        shadowOpacity: 8,
        shadowRadius: 8,
        elevation: 6,
        backgroundColor: "#fff",
        marginTop: 15,
      }}
    >
      <Icons
        style={{ marginTop: 10, paddingLeft: 10, paddingRight: 5 }}
        name={props.icon_text}
        size={20}
      />
      <TextInput
        placeholder={props.input_text}
        value={props.value_text}
        onChangeText={props.change_text}
        numberOfLines={1}
        style={{ width: 250 }}
      />
    </View>
  );
};

export default Input_Boxs;

import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ActivityIndicator } from "react-native";

const Button = (props) => {
  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={{
        backgroundColor: "#10c844",
        width: 300,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#ffffff",
        shadowOpacity: 8,
        shadowRadius: 3,
        elevation: 5,
        borderRadius: 20,
        height: 40,
        marginTop: 15,
      }}
    >
      {props.loading_text ? (
        <ActivityIndicator size={20} color={"#000000"} />
      ) : (
        <Text style={{ color: "#000000", fontSize: 17, fontWeight: 900 }}>
          {props.Button_text}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;

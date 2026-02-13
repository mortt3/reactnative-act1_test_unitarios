import Head from "expo-router/head";
import React from "react";
import { Text, View } from "react-native";
export default function Index() {
  return (
    <>
    <Head>
      <title>Nombre de la app</title>
    </Head>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text accessibilityRole="text">Edit app/index.tsx to edit this screen.</Text>
      </View>
    </>
  );
}

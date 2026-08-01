import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Colors } from "../theme/colors";

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>

        <Text style={styles.logo}>Rico Finance</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Toplam Varlık</Text>

          <Text style={styles.balance}>
            ₺152.450,82
          </Text>

          <Text style={styles.profit}>
            +₺8.254 (+5.72%)
          </Text>
        </View>

        <Text style={styles.section}>
          Portföy
        </Text>

        <View style={styles.stock}>
          <Text>TP2</Text>
          <Text style={styles.green}>+4.25%</Text>
        </View>

        <View style={styles.stock}>
          <Text>PRY</Text>
          <Text style={styles.green}>+2.16%</Text>
        </View>

        <View style={styles.stock}>
          <Text>THYAO</Text>
          <Text style={styles.green}>+1.74%</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:Colors.background,
    padding:20,
  },

  logo:{
    fontSize:30,
    fontWeight:"700",
    marginBottom:25,
    color:Colors.text,
  },

  card:{
    backgroundColor:Colors.card,
    borderRadius:22,
    padding:22,
    marginBottom:30,
  },

  label:{
    color:Colors.subtitle,
    fontSize:16,
  },

  balance:{
    fontSize:34,
    fontWeight:"700",
    marginTop:8,
    color:Colors.text,
  },

  profit:{
    marginTop:10,
    fontSize:18,
    color:Colors.success,
    fontWeight:"600",
  },

  section:{
    fontSize:22,
    fontWeight:"700",
    marginBottom:15,
    color:Colors.text,
  },

  stock:{
    backgroundColor:"#fff",
    borderRadius:18,
    padding:18,
    marginBottom:12,
    flexDirection:"row",
    justifyContent:"space-between",
  },

  green:{
    color:Colors.success,
    fontWeight:"700",
  },
});

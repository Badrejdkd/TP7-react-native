/*import React, { useState } from "react";
import { SafeAreaView, Text, Button, StyleSheet, View } from "react-native";
export default function App() {
 const messages = ["Bonjour", "Bienvenue", "Bonne chance", "Bon courage"];
 const [index, setIndex] = useState(0);
 const next = () => setIndex((i) => (i + 1) % messages.length);
 return (
 <SafeAreaView style={styles.container}>
 <Text style={styles.title}>Ex 2 — Texte dynamique</Text>
 <Text style={styles.msg}>{messages[index]}</Text>
 <View style={{ width: 220 }}>
 <Button title="Changer le message" onPress={next} />
 </View>
 </SafeAreaView>
 );
}*/
/*import React, { useState } from "react";
import { SafeAreaView, Text, Button, StyleSheet, View } from "react-native";
export default function App() {
 const messages = ["Bonjour", "Bienvenue", "Bonne chance", "Bon courage"];
 const [index, setIndex] = useState(0);
 const next = () => setIndex((i) => (i + 1) % messages.length);
 return (
 <SafeAreaView style={styles.container}>
 <Text style={styles.title}>Ex 2 — Texte dynamique</Text>
 <Text style={styles.msg}>{messages[index]}</Text>
 <View style={{ width: 220 }}>
 <Button title="Changer le message" onPress={next} />
 </View>
 </SafeAreaView>
 );
}
const styles = StyleSheet.create({
 container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 16 },
 title: { fontSize: 20, fontWeight: "700" },
 msg: { fontSize: 26, fontWeight: "700" },
});*/
/*import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, StyleSheet, Alert } from "react-native";
export default function App() {
 const [ready, setReady] = useState(false);
 useEffect(() => {
 // se déclenche une seule fois (montage)
 setReady(true);
 Alert.alert("Info", "Application démarrée ");
 }, []);
 return (
 <SafeAreaView style={styles.container}>
 <Text style={styles.title}>Ex 3 — useEffect au chargement</Text>
 <Text style={styles.state}>{ready ? " Ready" : " Loading..."}</Text>
 </SafeAreaView>
 );
}
const styles = StyleSheet.create({
 container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
 title: { fontSize: 20, fontWeight: "700" },
 state: { fontSize: 22, fontWeight: "700" },
});*/
/*import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, StyleSheet, Alert } from "react-native";
export default function App() {
 const [ready, setReady] = useState(false);
 useEffect(() => {
 // se déclenche une seule fois (montage)
 setReady(true);
 Alert.alert("Info", "Application démarrée ");
 }, []);
 return (
 <SafeAreaView style={styles.container}>
 <Text style={styles.title}>Ex 3 — useEffect au chargement</Text>
 <Text style={styles.state}>{ready ? " Ready" : " Loading..."}</Text>
 </SafeAreaView>
 );
}
const styles = StyleSheet.create({
 container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
 title: { fontSize: 20, fontWeight: "700" },
 state: { fontSize: 22, fontWeight: "700" },
});*/
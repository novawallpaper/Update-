import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

// Set this to the deployed HTTPS backend URL when the API is hosted.
const API_URL = "";

export default function App() {
  const [messages, setMessages] = useState([
    { id: "welcome", role: "assistant", text: "Namaste! Main TAZVIRA AI hoon. Aaj main aapki kya madad kar sakta hoon?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    const message = input.trim();
    if (!message || loading) return;

    setMessages(current => [...current, { id: String(Date.now()), role: "user", text: message }]);
    setInput("");

    if (!API_URL) {
      setMessages(current => [...current, {
        id: String(Date.now() + 1),
        role: "assistant",
        text: "TAZVIRA AI ka chat interface taiyar hai. AI jawab chalu karne ke liye secure cloud backend aur model API connect karna baaki hai."
      }]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL.replace(/\/$/, "")}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Server error");
      setMessages(current => [...current, {
        id: String(Date.now() + 2),
        role: "assistant",
        text: data.answer || "Mujhe jawab nahi mila."
      }]);
    } catch (error) {
      setMessages(current => [...current, {
        id: String(Date.now() + 3),
        role: "assistant",
        text: "Connection nahi ho paya. Internet aur backend server check karein."
      }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#101010" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.header}>
          <View style={styles.logo}><Text style={styles.logoText}>T</Text></View>
          <View style={styles.headerText}>
            <Text style={styles.brand}>TAZVIRA AI</Text>
            <Text style={styles.status}>YOUR AI ASSISTANT</Text>
          </View>
          <View style={styles.online}><View style={styles.dot} /></View>
        </View>

        <ScrollView style={styles.chat} contentContainerStyle={styles.chatContent}>
          <Text style={styles.date}>TODAY</Text>
          {messages.map(item => (
            <View key={item.id} style={[styles.messageRow, item.role === "user" ? styles.userRow : styles.aiRow]}>
              {item.role === "assistant" && <View style={styles.avatar}><Text style={styles.avatarText}>T</Text></View>}
              <View style={[styles.bubble, item.role === "user" ? styles.userBubble : styles.aiBubble]}>
                <Text style={styles.messageText}>{item.text}</Text>
              </View>
            </View>
          ))}
          {loading && <ActivityIndicator color="#d7b879" style={{ alignSelf: "flex-start", marginLeft: 48 }} />}
        </ScrollView>

        <View style={styles.composerWrap}>
          <View style={styles.composer}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Message TAZVIRA AI..."
              placeholderTextColor="#777"
              style={styles.input}
              multiline
              maxLength={12000}
              editable={!loading}
            />
            <TouchableOpacity style={[styles.send, (!input.trim() || loading) && styles.sendDisabled]} onPress={sendMessage} disabled={!input.trim() || loading}>
              <Text style={styles.sendText}>↑</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.disclaimer}>TAZVIRA AI can make mistakes. Verify important information.</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#101010" },
  flex: { flex: 1 },
  header: { height: 76, paddingHorizontal: 20, flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderBottomColor: "#292929" },
  logo: { width: 42, height: 42, borderRadius: 14, backgroundColor: "#d7b879", alignItems: "center", justifyContent: "center" },
  logoText: { color: "#17130c", fontSize: 25, fontWeight: "800" },
  headerText: { marginLeft: 12, flex: 1 },
  brand: { color: "#f5f1e8", fontSize: 17, letterSpacing: 2, fontWeight: "700" },
  status: { color: "#a99b7d", fontSize: 9, letterSpacing: 2, marginTop: 4 },
  online: { width: 9, height: 9, borderRadius: 9, backgroundColor: "#315b42", alignItems: "center", justifyContent: "center" },
  dot: { width: 4, height: 4, borderRadius: 4, backgroundColor: "#8bd6a5" },
  chat: { flex: 1 },
  chatContent: { padding: 18, paddingBottom: 28 },
  date: { color: "#777", fontSize: 10, letterSpacing: 2, textAlign: "center", marginVertical: 14 },
  messageRow: { flexDirection: "row", marginBottom: 18, alignItems: "flex-end" },
  userRow: { justifyContent: "flex-end" },
  aiRow: { justifyContent: "flex-start" },
  avatar: { width: 28, height: 28, borderRadius: 10, backgroundColor: "#d7b879", alignItems: "center", justifyContent: "center", marginRight: 9 },
  avatarText: { color: "#17130c", fontWeight: "800" },
  bubble: { maxWidth: "82%", paddingHorizontal: 15, paddingVertical: 12, borderRadius: 17 },
  aiBubble: { backgroundColor: "#222222", borderBottomLeftRadius: 5 },
  userBubble: { backgroundColor: "#d7b879", borderBottomRightRadius: 5 },
  messageText: { color: "#f5f1e8", fontSize: 15, lineHeight: 22 },
  composerWrap: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 10, borderTopWidth: 1, borderTopColor: "#292929" },
  composer: { minHeight: 54, maxHeight: 130, borderRadius: 18, backgroundColor: "#202020", borderWidth: 1, borderColor: "#383838", flexDirection: "row", alignItems: "center", paddingLeft: 15, paddingRight: 7 },
  input: { flex: 1, color: "#f5f1e8", fontSize: 15, paddingTop: 12, paddingBottom: 12, maxHeight: 110 },
  send: { width: 40, height: 40, borderRadius: 13, backgroundColor: "#d7b879", alignItems: "center", justifyContent: "center", marginLeft: 8 },
  sendDisabled: { opacity: 0.4 },
  sendText: { color: "#17130c", fontSize: 25, fontWeight: "700", marginTop: -3 },
  disclaimer: { color: "#777", fontSize: 10, textAlign: "center", marginTop: 9 }
});
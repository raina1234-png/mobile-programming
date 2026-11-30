import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { editDiary } from "../../src/features/diary/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/app/hooks";

export default function EditScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { id } = useLocalSearchParams<{ id: string }>();

  const entry = useAppSelector((state) =>
    state.diary.entries.find((item) => item.id === Number(id))
  );

  const [title, setTitle] = useState(entry?.title ?? "");
  const [body, setBody] = useState(entry?.body ?? "");
  const [mood, setMood] = useState(entry?.mood ?? "😊");

  if (!entry) {
    return <Text style={{ padding: 16 }}>Diary tidak ditemukan.</Text>;
  }

  const update = async () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert("Validasi", "Judul dan isi wajib diisi");
      return;
    }

    try {
      await dispatch(
        editDiary({
          id: entry.id,
          data: {
            title: title.trim(),
            body: body.trim(),
            mood: mood.trim() || "😊",
          },
        })
      ).unwrap();

      router.back();
    } catch {
      Alert.alert("Error", "Gagal memperbarui diary");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Edit Diary</Text>

      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Judul"
        style={styles.input}
      />

      <TextInput
        value={body}
        onChangeText={setBody}
        placeholder="Isi diary..."
        multiline
        style={[styles.input, styles.bodyInput]}
      />

      <TextInput
        value={mood}
        onChangeText={setMood}
        placeholder="Mood"
        style={styles.input}
      />

      <Pressable onPress={update} style={styles.button}>
        <Text style={styles.white}>Simpan Perubahan</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  heading: {
    fontSize: 24,
    fontWeight: "700",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    padding: 12,
    backgroundColor: "#fff",
  },
  bodyInput: {
    minHeight: 140,
    textAlignVertical: "top",
  },
  button: {
    padding: 14,
    alignItems: "center",
    borderRadius: 14,
    backgroundColor: "#2563EB",
  },
  white: {
    color: "#fff",
    fontWeight: "700",
  },
});
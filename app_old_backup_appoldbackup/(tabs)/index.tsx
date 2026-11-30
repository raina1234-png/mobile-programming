import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type DiaryItem = {
  id: number | string;
  title: string;
  diary_date: string;
  mood: string;
  preview: string;
};

export default function HomeScreen() {
  const router = useRouter();
  const [entries, setEntries] = useState<DiaryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDiaries = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:3000/api/diaries");
      if (!res.ok) throw new Error(`Gagal mengambil data diary (HTTP ${res.status})`);
      const json = await res.json();
      setEntries(Array.isArray(json) ? json : json.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDiaries();
  }, []);

  if (loading && entries.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Mengambil diary...</Text>
      </View>
    );
  }

  if (error && entries.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={loadDiaries}>
          <Text style={styles.retryText}>Coba Lagi</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Buku Harian</Text>
      <FlatList
        data={entries}
        keyExtractor={(item) => String(item.id)}
        refreshing={loading}
        onRefresh={loadDiaries}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/detail/[id]" as never,
                params: { id: String(item.id) },
              })
            }
          >
            <Text style={styles.mood}>{item.mood}</Text>
            <View style={styles.cardContent}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.date}>{item.diary_date}</Text>
              <Text style={styles.preview} numberOfLines={2}>
                {item.preview}
              </Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Belum ada diary.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F8FAFC",
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 12,
    color: "#111827",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    marginBottom: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
  },
  cardContent: {
    flex: 1,
  },
  mood: {
    fontSize: 32,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },
  date: {
    fontSize: 13,
    color: "#6B7280",
    marginVertical: 4,
  },
  preview: {
    fontSize: 14,
    color: "#374151",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 16,
  },
  loadingText: {
    fontSize: 14,
    color: "#374151",
  },
  error: {
    color: "#EF4444",
    textAlign: "center",
    fontSize: 14,
  },
  retryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#2563EB",
  },
  retryText: {
    color: "#fff",
    fontWeight: "600",
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    color: "#6B7280",
  },
});
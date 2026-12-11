import { useEffect, useState } from "react";

import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import axios from "axios";

// The structure of the API response
interface GithubUser {
  login: string;
  name: string;
  avatar_url: string;
  company: string | null;
  location: string | null;
  followers: number;
  following: number;
  public_repos: number;
}

export default function NetworkingScreen() {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch data from GitHub API
  const getUser = async () => {
    try {
      const response = await axios.get<GithubUser>(
        "https://api.github.com/users/1",
      );

      setUser(response.data);
    } catch (error) {
      setError("Failed to fetch user information.");
    } finally {
      setLoading(false);
    }
  };

  // Execute the request when the screen opens
  useEffect(() => {
    getUser();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#079D96" />
        <Text>Loading user information...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>GitHub User</Text>

      {user && (
        <View style={styles.card}>
          <Image source={{ uri: user.avatar_url }} style={styles.avatar} />

          <Text style={styles.name}>{user.name}</Text>

          <Text style={styles.username}>@{user.login}</Text>

          <Text style={styles.info}>
            Company: {user.company || "Not provided"}
          </Text>

          <Text style={styles.info}>
            Location: {user.location || "Not provided"}
          </Text>

          <View style={styles.stats}>
            <Text style={styles.stat}>Followers: {user.followers}</Text>

            <Text style={styles.stat}>Following: {user.following}</Text>

            <Text style={styles.stat}>Repositories: {user.public_repos}</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F8F9FC",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#079D96",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
    elevation: 5,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  name: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#333333",
  },

  username: {
    fontSize: 16,
    color: "#079D96",
    marginBottom: 20,
  },

  info: {
    fontSize: 16,
    color: "#555555",
    marginVertical: 6,
  },

  stats: {
    marginTop: 20,
    gap: 12,
  },

  stat: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333333",
  },

  error: {
    color: "red",
    fontSize: 16,
  },
});

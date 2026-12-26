import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";

import axios from "axios";

import { AppDispatch } from "../store";
import { setGithubProfile } from "../store/profileSlice";
import { styles } from "../styles/networking.styles";

// GitHub API response structure
interface GithubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  company: string | null;
  location: string | null;
  followers: number;
  following: number;
  public_repos: number;
}

export default function NetworkingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch<AppDispatch>();

  const [user, setUser] = useState<GithubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch GitHub user information
  const getUser = async () => {
    try {
      setError("");

      const response = await axios.get<GithubUser>(
        "https://api.github.com/users/1",
      );

      setUser(response.data);

      // Save profile information in Redux
      dispatch(
        setGithubProfile({
          name: response.data.name || response.data.login,
          avatarUrl: response.data.avatar_url,
        }),
      );
    } catch (error) {
      setError("Failed to fetch user information.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch data when the screen opens
  useEffect(() => {
    getUser();
  }, []);

  // Loading screen
  if (loading) {
    return (
      <View
        style={[
          styles.center,
          {
            paddingTop: insets.top,
            paddingBottom: insets.bottom + 20,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={styles.backButtonText}>‹ Back</Text>
        </TouchableOpacity>

        <ActivityIndicator size="large" color="#079D96" />

        <Text style={styles.loadingText}>Loading user information...</Text>
      </View>
    );
  }

  // Error screen
  if (error) {
    return (
      <View
        style={[
          styles.center,
          {
            paddingTop: insets.top,
            paddingBottom: insets.bottom + 20,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={styles.backButtonText}>‹ Back</Text>
        </TouchableOpacity>

        <Text style={styles.error}>{error}</Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => {
            setError("");
            setLoading(true);
            getUser();
          }}
        >
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Successful screen
  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: insets.top + 15,
          paddingBottom: insets.bottom + 30,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        activeOpacity={0.7}
      >
        <Text style={styles.backButtonText}>‹ Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>GitHub User</Text>

      {user && (
        <View style={styles.card}>
          <Image source={{ uri: user.avatar_url }} style={styles.avatar} />

          <Text style={styles.name}>{user.name || user.login}</Text>

          <Text style={styles.username}>@{user.login}</Text>

          <View style={styles.divider} />

          <Text style={styles.info}>
            Company: {user.company || "Not provided"}
          </Text>

          <Text style={styles.info}>
            Location: {user.location || "Not provided"}
          </Text>

          <View style={styles.stats}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{user.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{user.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{user.public_repos}</Text>
              <Text style={styles.statLabel}>Repositories</Text>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

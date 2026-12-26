import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F8F9FC",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  center: {
    flex: 1,
    backgroundColor: "#F8F9FC",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
    gap: 12,
  },

  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 20,
  },

  backButtonText: {
    fontSize: 19,
    fontWeight: "600",
    color: "#333333",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#292929",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: "#F0D35F",
  },

  name: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#333333",
  },

  username: {
    fontSize: 16,
    color: "#16C784",
    marginBottom: 20,
  },

  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 10,
  },

  info: {
    fontSize: 16,
    color: "#555555",
    marginVertical: 6,
  },

  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 25,
    gap: 8,
  },

  statBox: {
    alignItems: "center",
    flex: 1,
  },

  statNumber: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#16C784",
  },

  statLabel: {
    fontSize: 11,
    color: "#777777",
    marginTop: 5,
    textAlign: "center",
  },

  loadingText: {
    color: "#555555",
    fontSize: 15,
  },

  error: {
    color: "#D94343",
    fontSize: 16,
    textAlign: "center",
  },

  retryButton: {
    backgroundColor: "#F0D35F",
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 30,
    marginTop: 10,
  },

  retryText: {
    color: "#222222",
    fontSize: 15,
    fontWeight: "bold",
  },
});

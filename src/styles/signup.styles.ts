import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F28C38",
  },

  screen: {
    flex: 1,
    margin: 10,
    marginTop: 32,
    marginBottom: 4,
    backgroundColor: "#F8F9FC",
    borderRadius: 40,
    overflow: "hidden",
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 45,
    paddingTop: 55,
    paddingBottom: 65,
    justifyContent: "space-between",
  },

  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#D96B27",
    textAlign: "center",
    marginBottom: 65,
  },

  inputContainer: {
    gap: 22,
  },

  input: {
    height: 55,
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    paddingHorizontal: 25,
    fontSize: 15,
    color: "#333333",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 7,
  },

  error: {
    color: "#D94343",
    fontSize: 12,
    marginTop: -15,
    marginLeft: 12,
  },

  bottomSection: {
    alignItems: "center",
    marginTop: 80,
  },

  button: {
    width: "100%",
    height: 50,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",

    elevation: 6,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "500",
  },

  license: {
    color: "#F28C38",
    fontSize: 12,
    fontWeight: "500",
    marginTop: 22,
    textAlign: "center",
  },
});

export const buttonGradient = ["#FFC247", "#F28C38"] as const;

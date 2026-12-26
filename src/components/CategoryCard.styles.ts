import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    width: 102,
    height: 172,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  selectedCard: {
    backgroundColor: "#F0D35F",
  },

  icon: {
    fontSize: 39,
  },

  name: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333333",
    textAlign: "center",
  },

  arrow: {
    width: 27,
    height: 27,
    backgroundColor: "#E57B80",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  selectedArrow: {
    backgroundColor: "#FFFFFF",
  },

  arrowText: {
    fontSize: 22,
    lineHeight: 25,
    color: "#222222",
  },

  categoryImage: {
    width: 75,
    height: 75,
  },
});

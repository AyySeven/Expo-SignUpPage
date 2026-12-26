import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    height: 170,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    marginBottom: 22,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  productInfo: {
    padding: 17,
    width: "65%",
    zIndex: 1,
  },

  weekLabel: {
    fontSize: 12,
    color: "#444444",
    marginBottom: 15,
  },

  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
  },

  weight: {
    fontSize: 11,
    color: "#BBBBBB",
    marginTop: 5,
  },

  price: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#CB805A",
    marginTop: 5,
  },

  imageContainer: {
    position: "absolute",
    right: 0,
    top: 12,
    width: "43%",
    height: 140,
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  placeholder: {
    fontSize: 65,
  },

  addButton: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: 87,
    height: 50,
    backgroundColor: "#F0D35F",
    borderTopRightRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },

  addedButton: {
    backgroundColor: "#16C784",
  },

  addButtonText: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  rating: {
    position: "absolute",
    bottom: 16,
    left: 105,
  },

  ratingText: {
    fontSize: 12,
    color: "#333333",
    fontWeight: "600",
  },
});

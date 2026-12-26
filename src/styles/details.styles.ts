import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FC",
    paddingHorizontal: 22,
    paddingTop: 55,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F9FC",
    gap: 15,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    alignItems: "center",
    justifyContent: "center",
  },

  backText: {
    fontSize: 28,
    color: "#333333",
  },

  favoriteButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F0D35F",
    alignItems: "center",
    justifyContent: "center",
  },

  favoriteText: {
    color: "#FFFFFF",
    fontSize: 23,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#292929",
    width: "75%",
  },

  price: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#C77D5B",
    marginTop: 18,
  },

  imageContainer: {
    height: 215,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 15,
  },

  productImage: {
    width: "100%",
    height: "100%",
  },

  detailsContainer: {
    gap: 17,
    marginTop: 5,
  },

  detailRow: {
    gap: 5,
  },

  label: {
    fontSize: 13,
    color: "#BBBBBB",
  },

  value: {
    fontSize: 16,
    fontWeight: "500",
    color: "#222222",
  },

  ingredientsTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222222",
    marginTop: 55,
    marginBottom: 18,
  },

  ingredientsContainer: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
  },

  ingredientCard: {
    width: 95,
    height: 95,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },

  ingredientIcon: {
    fontSize: 30,
  },

  ingredientName: {
    fontSize: 11,
    color: "#444444",
    marginTop: 7,
  },

  orderButton: {
    height: 60,
    backgroundColor: "#F0D35F",
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 55,
    marginBottom: 100,
  },

  addedButton: {
    backgroundColor: "#16C784",
  },

  orderText: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#222222",
  },

  ingredientImage: {
    width: 55,
    height: 55,
    marginBottom: 8,
  },
});

import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FC",
    paddingHorizontal: 22,
    paddingTop: 55,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },

  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  profileImage: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: "#F0D35F",
  },

  profilePlaceholder: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#EEEEEE",
    alignItems: "center",
    justifyContent: "center",
  },

  profileName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333333",
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginBottom: 20,
  },

  menuButton: {
    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
  },

  menuIcon: {
    fontSize: 30,
    color: "#333333",
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 15,
    color: "#999999",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#292929",
    marginBottom: 25,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#BBBBBB",
    marginBottom: 30,
    paddingBottom: 8,
  },

  searchIcon: {
    fontSize: 27,
    marginRight: 12,
    color: "#444444",
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#333333",
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 15,
  },

  categoryList: {
    paddingBottom: 25,
    gap: 18,
  },

  categoryCard: {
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
    shadowOffset: { width: 0, height: 3 },
  },

  selectedCategory: {
    backgroundColor: "#F0D35F",
  },

  categoryIcon: {
    fontSize: 39,
  },

  categoryName: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333333",
    textAlign: "center",
  },

  categoryArrow: {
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

  popularHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  itemCount: {
    color: "#999999",
    fontSize: 12,
  },

  productCard: {
    height: 150,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    marginBottom: 22,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  productInfo: {
    padding: 17,
    width: "65%",
  },

  weekLabel: {
    fontSize: 12,
    color: "#444444",
    marginBottom: 15,
  },

  productName: {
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

  productImage: {
    position: "absolute",
    right: 0,
    top: 12,
    width: "43%",
    height: 100,
  },

  imagePlaceholder: {
    position: "absolute",
    right: 0,
    top: 12,
    width: "43%",
    height: 100,
    alignItems: "center",
    justifyContent: "center",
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
  },

  addedButton: {
    backgroundColor: "#16C784",
  },

  addButtonText: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#222222",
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

  emptyText: {
    textAlign: "center",
    color: "#999999",
    marginTop: 35,
  },
});

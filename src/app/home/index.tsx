import { useState } from "react";

import {
    Alert,
    FlatList,
    Image,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";

import { AppDispatch, RootState } from "../../store";

import { setCategory, toggleCartItem } from "../../store/cartSlice";

import { categories, products } from "../../data/products";

import CategoryCard from "../../components/CategoryCard";
import ProductCard from "../../components/ProductCard";

import { styles } from "../../styles/home.styles";

export default function HomeScreen() {
  const router = useRouter();

  const dispatch = useDispatch<AppDispatch>();

  // Redux state
  const selectedCategory = useSelector(
    (state: RootState) => state.cart.selectedCategory,
  );

  const cartItems = useSelector((state: RootState) => state.cart.cartItems);

  // GitHub profile from Redux
  const githubProfile = useSelector((state: RootState) => state.profile);

  // Search state
  const [search, setSearch] = useState("");

  // Filter products by category and search
  const filteredProducts = products.filter((item) => {
    const matchesCategory = item.category === selectedCategory;

    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Navigate to product details
  const openProduct = (id: string) => {
    router.push({
      pathname: "/item/[id]",
      params: { id },
    });
  };

  // Add or remove product from cart
  const handleCartToggle = (id: string) => {
    dispatch(toggleCartItem(id));
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <View style={styles.headerRow}>
        {/* Profile */}
        <TouchableOpacity
          style={styles.profileContainer}
          onPress={() => router.push("/networking")}
          activeOpacity={0.8}
        >
          {githubProfile.avatarUrl ? (
            <Image
              source={{ uri: githubProfile.avatarUrl }}
              style={styles.profileImage}
            />
          ) : (
            <View style={styles.profilePlaceholder}>
              <Text>👤</Text>
            </View>
          )}

          <Text style={styles.profileName}>
            {githubProfile.name || "Loading profile..."}
          </Text>
        </TouchableOpacity>

        {/* Three-line menu */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => {
            Alert.alert(
              "Log Out",
              "Are you sure you want to log out?",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Log Out",
                  style: "destructive",
                  onPress: () => router.replace("/"),
                },
              ],
              { cancelable: true },
            );
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
      </View>
      {/* Title */}

      <Text style={styles.subtitle}>Food</Text>

      <Text style={styles.title}>Delivery</Text>

      {/* Search */}

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>⌕</Text>

        <TextInput
          placeholder="Search..."
          placeholderTextColor="#BBBBBB"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
          autoCorrect={false}
        />
      </View>

      {/* Categories */}

      <Text style={styles.sectionTitle}>Categories</Text>

      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            selected={selectedCategory === item.id}
            onPress={() => dispatch(setCategory(item.id))}
          />
        )}
      />

      {/* Popular Products */}

      <View style={styles.popularHeader}>
        <Text style={styles.sectionTitle}>Popular</Text>

        <Text style={styles.itemCount}>{filteredProducts.length} items</Text>
      </View>

      {/* Product Cards */}

      {filteredProducts.length === 0 ? (
        <Text style={styles.emptyText}>No products found.</Text>
      ) : (
        filteredProducts.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            isAdded={cartItems.includes(item.id)}
            onPress={() => openProduct(item.id)}
            onAddPress={() => handleCartToggle(item.id)}
          />
        ))
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

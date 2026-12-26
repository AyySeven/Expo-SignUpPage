import { useState } from "react";

import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";

import { useDispatch, useSelector } from "react-redux";

import { AppDispatch, RootState } from "../../store";

import { toggleCartItem } from "../../store/cartSlice";

import { products } from "../../data/products";

import { styles } from "../../styles/details.styles";

export default function DetailsScreen() {
  const router = useRouter();

  const { id } = useLocalSearchParams<{ id: string }>();

  const dispatch = useDispatch<AppDispatch>();

  const [favorite, setFavorite] = useState(false);

  const cartItems = useSelector((state: RootState) => state.cart.cartItems);

  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Product not found.</Text>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isAdded = cartItems.includes(product.id);

  const handleOrder = () => {
    dispatch(toggleCartItem(product.id));
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => setFavorite(!favorite)}
        >
          <Text style={styles.favoriteText}>{favorite ? "★" : "☆"}</Text>
        </TouchableOpacity>
      </View>

      {/* Product information */}

      <Text style={styles.title}>{product.name}</Text>

      <Text style={styles.price}>${product.price.toFixed(2)}</Text>

      {/* Product image */}

      <View style={styles.imageContainer}>
        {product.image ? (
          <Image
            source={product.image}
            style={styles.productImage}
            resizeMode="contain"
          />
        ) : (
          <Text style={{ fontSize: 155 }}>
            {product.category === "pizza"
              ? "🍕"
              : product.category === "seafood"
                ? "🍤"
                : "🥤"}
          </Text>
        )}
      </View>

      {/* Specifications */}

      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Size</Text>
          <Text style={styles.value}>{product.size}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Crust</Text>
          <Text style={styles.value}>{product.crust}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Delivery in</Text>
          <Text style={styles.value}>{product.deliveryTime}</Text>
        </View>
      </View>

      {/* Ingredients */}

      <Text style={styles.ingredientsTitle}>Ingredients</Text>

      <View style={styles.ingredientsContainer}>
        {product.ingredients.map((ingredient, index) => (
          <View key={`${ingredient}-${index}`} style={styles.ingredientCard}>
            <Image
              source={ingredient.image}
              style={styles.ingredientImage}
              resizeMode="contain"
            />

            <Text style={styles.ingredientName}>{ingredient.name}</Text>
          </View>
        ))}
      </View>

      {/* Order button */}

      <TouchableOpacity
        style={[styles.orderButton, isAdded && styles.addedButton]}
        activeOpacity={0.8}
        onPress={handleOrder}
      >
        <Text style={styles.orderText}>
          {isAdded ? "Added to cart  ✓" : "Place an order  ›"}
        </Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

import { Image, Text, TouchableOpacity, View } from "react-native";

import { Product } from "../data/products";
import { styles } from "./ProductCard.styles";

interface Props {
  product: Product;
  isAdded: boolean;
  onPress: () => void;
  onAddPress: () => void;
}

export default function ProductCard({
  product,
  isAdded,
  onPress,
  onAddPress,
}: Props) {
  const placeholder =
    product.category === "pizza"
      ? "🍕"
      : product.category === "seafood"
        ? "🍤"
        : "🥤";

  return (
    <View style={styles.card}>
      {/* Product information */}

      <TouchableOpacity
        style={styles.productInfo}
        onPress={onPress}
        activeOpacity={0.85}
      >
        <Text style={styles.weekLabel}>👑 top of the week</Text>

        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.weight}>Weight {product.weight}</Text>

        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      </TouchableOpacity>

      {/* Product image */}

      <TouchableOpacity
        style={styles.imageContainer}
        onPress={onPress}
        activeOpacity={0.85}
      >
        {product.image ? (
          <Image
            source={product.image}
            style={styles.image}
            resizeMode="contain"
          />
        ) : (
          <Text style={styles.placeholder}>{placeholder}</Text>
        )}
      </TouchableOpacity>

      {/* Add to cart */}

      <TouchableOpacity
        style={[styles.addButton, isAdded && styles.addedButton]}
        onPress={onAddPress}
        activeOpacity={0.7}
      >
        <Text style={styles.addButtonText}>{isAdded ? "✓" : "+"}</Text>
      </TouchableOpacity>

      {/* Rating */}

      <View style={styles.rating}>
        <Text style={styles.ratingText}>★ 5.0</Text>
      </View>
    </View>
  );
}

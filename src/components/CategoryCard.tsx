import { Image, Text, TouchableOpacity, View } from "react-native";
import { Category } from "../data/products";
import { styles } from "./CategoryCard.styles";

interface Props {
  category: Category;
  selected: boolean;
  onPress: () => void;
}

export default function CategoryCard({ category, selected, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[styles.card, selected && styles.selectedCard]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={category.image}
        style={styles.categoryImage}
        resizeMode="contain"
      />

      <Text style={styles.name}>{category.name}</Text>

      <View style={[styles.arrow, selected && styles.selectedArrow]}>
        <Text style={styles.arrowText}>›</Text>
      </View>
    </TouchableOpacity>
  );
}

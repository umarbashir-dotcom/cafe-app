import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

// Props: name, price, details, image, onPress, isFavourite, onToggleFavourite, horizontal
// horizontal = true  -> image on the left (small phone screens)
// horizontal = false -> image on top (tablet and laptop)
export default function MenuCard({
  name,
  price,
  details,
  image,
  onPress,
  isFavourite = false,
  onToggleFavourite,
  horizontal = false,
}) {
  // If the image link fails, we show a coloured box with the first letter
  const [imageFailed, setImageFailed] = useState(false);

  // image can be a link (string) or a local file (require(...) gives a number)
  const source = typeof image === "number" ? image : { uri: image };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        horizontal && styles.cardRow,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={horizontal ? styles.imageRow : styles.imageTop}>
        {image && !imageFailed ? (
          <Image
            source={source}
            style={styles.imageFill}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <View style={styles.fallback}>
            <Text style={styles.fallbackText}>{name?.charAt(0)}</Text>
          </View>
        )}

        {/* Favourite heart */}
        <Pressable
          onPress={onToggleFavourite}
          hitSlop={8}
          style={[styles.heart, horizontal && styles.heartSmall]}
        >
          <Ionicons
            name={isFavourite ? "heart" : "heart-outline"}
            size={horizontal ? 15 : 18}
            color={isFavourite ? "#e11d48" : "#17233b"}
          />
        </Pressable>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          <Text style={styles.price}>Rs. {price}</Text>
        </View>

        {details ? (
          <Text style={styles.details}>{details}</Text>
        ) : (
          <Text style={styles.noDetails}>No details yet</Text>
        )}

        <View style={styles.button}>
          <Text style={styles.buttonText}>Add to order</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde3ee",
    borderRadius: 16,
    padding: 12,
    gap: 12,
  },
  cardRow: {
    flexDirection: "row",
  },
  cardPressed: {
    opacity: 0.85,
  },

  imageTop: {
    width: "100%",
    height: 150,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#e8ecf4",
  },
  imageRow: {
    width: 96,
    height: 96,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#e8ecf4",
  },
  imageFill: {
    width: "100%",
    height: "100%",
  },
  fallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#dbe5f8",
  },
  fallbackText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#2563eb",
  },

  heart: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  heartSmall: {
    top: 4,
    right: 4,
    width: 26,
    height: 26,
    borderRadius: 13,
  },

  body: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#17233b",
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2563eb",
  },
  details: {
    marginTop: 4,
    fontSize: 14,
    color: "#64708a",
  },
  noDetails: {
    marginTop: 4,
    fontSize: 14,
    fontStyle: "italic",
    color: "#64708a",
  },
  button: {
    marginTop: 12,
    backgroundColor: "#2563eb",
    borderRadius: 12,
    paddingVertical: 9,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "500",
  },
});
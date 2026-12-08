import { Ionicons } from "@expo/vector-icons";
import {
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MenuCard from "../components/MenuCard";

// ---------- Sample data (UI only) ----------
// Later you will replace these with useState and real storage.

const MENU = [
  {
    id: "1",
    name: "Chai",
    price: 60,
    image: "https://t3.ftcdn.net/jpg/15/58/24/72/360_F_1558247276_s9U1tBLggoEQqclOU0dquqK4WAFj8CID.jpg",
  },
  {
    id: "2",
    name: "Samosa",
    price: 40,
    details: "Crispy, served with chutney",
    image: "https://media.istockphoto.com/id/502663991/photo/punjabi-samosa-23.jpg?s=612x612&w=0&k=20&c=Ne0ArOpa-4L2N-INtPnq371fFZoM6qWW6R4ryN9TWW0=",
  },
  {
    id: "3",
    name: "Club Sandwich",
    price: 120,
    details: "Chicken, egg and fresh salad",
    image: "https://img.magnific.com/free-photo/side-view-club-sandwich-with-salted-cucumbers-lemon-olives-round-white-plate_176474-3049.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    id: "4",
    name: "French Fries",
    price: 100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2uFjLohbzv-rdEhsLv3IqPDDOjejPpiR11MyGc-P_R62xnHCePEaQqMw&s=10",
  },
  {
    id: "5",
    name: "Cold Coffee",
    price: 160,
    details: "Large glass with ice cream",
    image: "https://www.southernliving.com/thmb/wcI2A-i0qEAMQNdimSFIAFGoOwg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Coffee_Beauty_580-33e72cc4f3c84e51a7a5a8ccb0447cd8.jpg",
  },
];

// User info (login session data)
const USER = { name: "Umar", role: "Student" };

// Favourite item ids (stays on the phone)
const FAVOURITE_IDS = ["2", "5"];

// Cart: items added but not ordered yet (stays on the phone)
const CART = [
  // { id: "3", name: "Club Sandwich", qty: 1, price: 120 },
  // { id: "4", name: "French Fries", qty: 1, price: 100 },
];

// Confirmed orders (the cafe staff must see these, so they live in the cloud)
const ORDERS = [
  { id: "1002", items: "Club Sandwich, French Fries", total: 220, status: "Preparing" },
  { id: "1001", items: "Chai, Samosa", total: 100, status: "Completed" },
];

export default function Index() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets(); // space used by status bar (top) and navigation buttons (bottom)

  const isWide = width >= 1024; // laptop: cart goes to the right side
  const numColumns = width >= 1200 ? 3 : width >= 640 ? 2 : 1;

  // TODO (next step): replace with state variables
  const itemCount = 0;
  const total = 0;
  const activeFilter = "all"; // "all" or "favourites"
  const handleAdd = (item) => {};
  const handleToggleFavourite = (item) => {};
  const handleClear = () => {};
  const handlePlaceOrder = () => {};

  const renderHeader = () => (
    <View>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Good food.{"\n"}Good mood.</Text>
        <Text style={styles.heroText}>
          Pick your items, check the total, and walk to the counter.
        </Text>
      </View>

      <View style={styles.menuHeading}>
        <Text style={styles.menuTitle}>Our menu</Text>
        <Text style={styles.menuCount}>{MENU.length} items on the menu</Text>
      </View>

      {/* Filter chips */}
      <View style={styles.chips}>
        <View style={[styles.chip, activeFilter === "all" && styles.chipActive]}>
          <Text
            style={[
              styles.chipText,
              activeFilter === "all" && styles.chipTextActive,
            ]}
          >
            All items
          </Text>
        </View>
        <View
          style={[styles.chip, activeFilter === "favourites" && styles.chipActive]}
        >
          <Ionicons
            name="heart"
            size={14}
            color={activeFilter === "favourites" ? "#ffffff" : "#e11d48"}
          />
          <Text
            style={[
              styles.chipText,
              activeFilter === "favourites" && styles.chipTextActive,
            ]}
          >
            Favourites ({FAVOURITE_IDS.length})
          </Text>
        </View>
      </View>
    </View>
  );

  const renderFooter = () => (
    <View style={styles.ordersSection}>
      <Text style={styles.menuTitle}>My orders</Text>

      {ORDERS.length === 0 ? (
        <Text style={styles.emptyText}>You have not placed any orders yet.</Text>
      ) : (
        ORDERS.map((order) => (
          <View key={order.id} style={styles.orderRow}>
            <View style={styles.orderInfo}>
              <Text style={styles.orderId}>Order #{order.id}</Text>
              <Text style={styles.orderItems} numberOfLines={1}>
                {order.items}
              </Text>
            </View>
            <View style={styles.orderRight}>
              <Text style={styles.orderTotal}>Rs. {order.total}</Text>
              <View
                style={[
                  styles.badge,
                  order.status === "Completed"
                    ? styles.badgeDone
                    : styles.badgeWait,
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    order.status === "Completed"
                      ? styles.badgeTextDone
                      : styles.badgeTextWait,
                  ]}
                >
                  {order.status}
                </Text>
              </View>
            </View>
          </View>
        ))
      )}
    </View>
  );

  return (
    <View style={styles.screen}>
      {/* White icons (time, battery) on the dark header */}
      <StatusBar barStyle="light-content" />

      {/* Header with user info. paddingTop keeps it below the status bar */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <View style={styles.headerInner}>
          <View style={styles.headerLeft}>
            <View style={styles.logoBox}>
              <Ionicons name="cafe-outline" size={22} color="#ffffff" />
            </View>
            <View>
              <Text style={styles.headerTitle}>Campus Cafe</Text>
              <Text style={styles.headerSub}>Eat, relax, study</Text>
            </View>
          </View>

          <View style={styles.userChip}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{USER.name.charAt(0)}</Text>
            </View>
            {isWide && (
              <View>
                <Text style={styles.userName}>{USER.name}</Text>
                <Text style={styles.userRole}>{USER.role}</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      <View style={[styles.content, isWide && styles.contentWide]}>
        <FlatList
          key={numColumns}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          data={MENU}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          ListHeaderComponent={renderHeader}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>No items on the menu</Text>
              <Text style={styles.emptyText}>
                The cafe has not added any items yet.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={[styles.cell, { flex: 1 / numColumns }]}>
              <MenuCard
                name={item.name}
                price={item.price}
                details={item.details}
                image={item.image}
                horizontal={numColumns === 1}
                isFavourite={FAVOURITE_IDS.includes(item.id)}
                onToggleFavourite={() => handleToggleFavourite(item)}
                onPress={() => handleAdd(item)}
              />
            </View>
          )}
        />

        {/* Cart: bottom bar on phone, side card on laptop */}
        <View
          style={
            isWide
              ? styles.summaryWide
              : [styles.summaryBar, { paddingBottom: 14 + insets.bottom }]
          }
        >
          {isWide && (
            <>
              <Text style={styles.summaryTitle}>Your cart</Text>
              {CART.length === 0 ? (
                <Text style={styles.emptyText}>Your cart is empty.</Text>
              ) : (
                CART.map((line) => (
                  <View key={line.id} style={styles.cartLine}>
                    <Text style={styles.cartName}>
                      {line.name} x{line.qty}
                    </Text>
                    <Text style={styles.cartPrice}>Rs. {line.price * line.qty}</Text>
                  </View>
                ))
              )}
            </>
          )}

          <View style={isWide ? styles.statsWide : styles.statsBar}>
            <Text style={styles.itemsText}>Items: {itemCount}</Text>
            <Text style={styles.totalText}>Total: Rs. {total}</Text>
          </View>

          <View style={isWide ? styles.buttonsWide : styles.buttonsBar}>
            <Pressable
              onPress={handleClear}
              style={[styles.clearButton, isWide && styles.buttonWide]}
            >
              <Text style={styles.clearText}>Clear order</Text>
            </Pressable>
            <Pressable
              onPress={handlePlaceOrder}
              style={[styles.placeButton, isWide && styles.buttonWide]}
            >
              <Text style={styles.placeText}>Place order</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f3f5fa",
  },

  // Header
  header: {
    backgroundColor: "#17233b",
  },
  headerInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  logoBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
  },
  headerSub: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
  },
  userChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
  },
  userName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ffffff",
  },
  userRole: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
  },

  // Page layout
  content: {
    flex: 1,
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
  },
  contentWide: {
    flexDirection: "row",
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 10,
  },
  cell: {
    padding: 6,
  },

  // Hero
  hero: {
    backgroundColor: "#2563eb",
    borderRadius: 16,
    padding: 20,
    margin: 6,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: "#ffffff",
    lineHeight: 32,
  },
  heroText: {
    marginTop: 8,
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    maxWidth: 320,
  },

  // Menu heading and chips
  menuHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginTop: 18,
    marginBottom: 10,
    marginHorizontal: 6,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#17233b",
  },
  menuCount: {
    fontSize: 14,
    color: "#64708a",
  },
  chips: {
    flexDirection: "row",
    gap: 8,
    marginHorizontal: 6,
    marginBottom: 6,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#dde3ee",
    backgroundColor: "#ffffff",
  },
  chipActive: {
    backgroundColor: "#17233b",
    borderColor: "#17233b",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#17233b",
  },
  chipTextActive: {
    color: "#ffffff",
  },

  // Empty list
  empty: {
    margin: 6,
    padding: 32,
    alignItems: "center",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#dde3ee",
    borderRadius: 16,
    backgroundColor: "#ffffff",
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#17233b",
  },
  emptyText: {
    marginTop: 4,
    fontSize: 14,
    color: "#64708a",
  },

  // My orders
  ordersSection: {
    marginTop: 24,
    marginHorizontal: 6,
    gap: 8,
  },
  orderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    padding: 14,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde3ee",
    borderRadius: 12,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 14,
    fontWeight: "700",
    color: "#17233b",
  },
  orderItems: {
    marginTop: 2,
    fontSize: 13,
    color: "#64708a",
  },
  orderRight: {
    alignItems: "flex-end",
    gap: 6,
  },
  orderTotal: {
    fontSize: 14,
    fontWeight: "700",
    color: "#17233b",
  },
  badge: {
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  badgeDone: {
    backgroundColor: "#dcfce7",
  },
  badgeWait: {
    backgroundColor: "#fef3c7",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "500",
  },
  badgeTextDone: {
    color: "#166534",
  },
  badgeTextWait: {
    color: "#92400e",
  },

  // Cart: phone bar
  summaryBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    padding: 14,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#dde3ee",
  },
  statsBar: {
    gap: 2,
  },
  buttonsBar: {
    flexDirection: "row",
    gap: 8,
  },

  // Cart: laptop card
  summaryWide: {
    width: 300,
    alignSelf: "flex-start",
    margin: 16,
    marginLeft: 0,
    padding: 20,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde3ee",
    borderRadius: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#17233b",
    marginBottom: 12,
  },
  cartLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  cartName: {
    fontSize: 14,
    color: "#17233b",
  },
  cartPrice: {
    fontSize: 14,
    color: "#64708a",
  },
  statsWide: {
    gap: 6,
    marginTop: 10,
    paddingTop: 14,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: "#dde3ee",
  },
  buttonsWide: {
    gap: 8,
  },

  itemsText: {
    fontSize: 14,
    color: "#64708a",
  },
  totalText: {
    fontSize: 17,
    fontWeight: "700",
    color: "#17233b",
  },

  // Buttons
  clearButton: {
    borderWidth: 1,
    borderColor: "#dde3ee",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  placeButton: {
    backgroundColor: "#2563eb",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  buttonWide: {
    alignItems: "center",
  },
  clearText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#17233b",
  },
  placeText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#ffffff",
  },
});
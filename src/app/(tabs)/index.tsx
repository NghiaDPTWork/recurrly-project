import { Image } from "expo-image";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.screen}>
      {/* Cách 1: dùng StyleSheet */}
      <View style={styles.topHalf}>
        <Image
          source={require("@/assets/images/icon.png")}
          style={styles.logo}
          contentFit="contain"
          accessibilityLabel="Recurrly logo"
        />
        <Text style={styles.title}>Recurrly</Text>
        <Text style={styles.subtitle}>Styled with StyleSheet</Text>
      </View>

      {/* Cách 2: dùng NativeWind className */}
      <View className="flex-1 items-center justify-center gap-3 bg-blue-50 p-6">
        <Text className="text-2xl font-bold text-blue-600">
          Welcome to Nativewind!
        </Text>
        <Text className="text-center text-base text-slate-600">
          Styled with NativeWind className
        </Text>
        <Link
          href={"/onboarding"}
          className="rounded bg-black text-white px-4 py-3"
        >
          Go to onboarding
        </Link>
        <Link
          href={"/(auth)/sign-in"}
          className="rounded bg-black text-white px-4 py-3"
        >
          Go to sign-in
        </Link>
        <Link
          href="/subscriptions/spotify"
          className="rounded bg-black text-white px-4 py-3"
        >
          Spotify Subscription
        </Link>
        <Link
          href={{
            pathname: "/subscriptions/[id]",
            params: { id: "claude" },
          }}
          className="rounded bg-black text-white px-4 py-3"
        >
          Claude Max Subscription
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  topHalf: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 12,
    backgroundColor: "#FFFFFF",
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 22,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1C1917",
  },
  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
  },
});

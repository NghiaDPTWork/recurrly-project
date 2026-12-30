import { Link } from "expo-router";
import { View, Text } from "react-native";

const SignIn = () => {
  return (
    <View>
      <Text>Welcome to sign-in</Text>
      <Link
        href={"/(auth)/sign-up"}
        className="mt-4 rounded bg-black text-white p-4"
      >
        {" "}
        Create account
      </Link>
    </View>
  );
};

export default SignIn;

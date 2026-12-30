import { Link } from "expo-router";
import { View, Text } from "react-native";

const SignUp = () => {
  return (
    <View>
      <Text>Welcome to sign-up</Text>
      <Link
        href={"/(auth)/sign-in"}
        className="mt-4 rounded bg-black text-white p-4"
      >
        {" "}
        Sign-in{" "}
      </Link>
    </View>
  );
};

export default SignUp;

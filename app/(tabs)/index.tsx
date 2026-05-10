import "@/global.css"
import { Link } from "expo-router";
import { Text, View } from "react-native";
 
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-base font-bold text-success">
        Welcome to Nativewind! jerry ebizo
      </Text>
      <Link href="/onboarding" className="mt-4 rounded bg-primary px-4 py-2">
        <Text className="text-white">Go to Onboarding</Text>
      </Link>
      <Link href="/signin" className="mt-4 rounded bg-primary px-4 py-2">
        <Text className="text-white">Sign In</Text>
      </Link>
      <Link href="/signup" className="mt-4 rounded bg-primary px-4 py-2">
        <Text className="text-white">Sign Up</Text>
      </Link>

      <Link href="/subscriptions/spotify" className="mt-4 rounded bg-primary px-4 py-2">
        <Text className="text-white">Spotify Sub</Text>
      </Link>
      <Link href={{ 
        pathname: "/subscriptions/[id]",
        params: { id: "Claude" }
       }}>
        <Text className="text-white">Claude Max Subscription</Text>
      
      </Link>

      
    </View>
  );
}
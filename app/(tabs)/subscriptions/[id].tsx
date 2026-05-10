import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SubscriptionDetails = () => {
    const { id } = useLocalSearchParams();
  return (
    <View>
      <Text>Subscription Details: {id}</Text>
      <Text>{id}</Text>
      <Link href="/index">Go Back</Link>
    </View>
  );
};

export default SubscriptionDetails;

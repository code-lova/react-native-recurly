import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const signup = () => {
  return (
    <View>
      <Text>Welcome to our app! Create a new account to get started.</Text>
      <Link href="/(auth)/signin">Already have an account? Sign In</Link>
    </View>
  )
}

export default signup
import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const signin = () => {
  return (
    <View>
      <Text>Signin</Text>
      <Link href="/(auth)/signup">Create an Account</Link>
    </View>
  )
}

export default signin
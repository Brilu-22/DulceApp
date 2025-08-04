import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Slot } from 'expo-router'
import '../../global.css' // Import global styles

export default function _layout() {
  return (
    <View>
      <Slot />
    </View>
  )
}

const styles = StyleSheet.create({})
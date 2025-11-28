import { Feather, FontAwesome, Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'


export default function _layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          height: 100,
          width: 100,
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "#000",
          height: 72,
          marginVertical:'auto',
          position: "absolute",
          overflow: "hidden",
          borderTopColor: "#ffffff51",
          borderTopWidth: 1,

        },

      }}
    >
      <Tabs.Screen name="index" options={{
        headerShown: false,
        title: "Home",
        tabBarIcon: ({ color, size, focused }) => (
          focused ? <Ionicons name="home-sharp" size={24} color="white" /> : <Ionicons name="home-outline" size={24} color="white" />
        ),
      }} />
      <Tabs.Screen name="Reels" options={{
        headerShown: false,
        tabBarIcon: ({ color, size, focused }) => (
          focused ? <Ionicons name="play-sharp" size={24} color="white" /> : <Ionicons name="play-outline" size={24} color="white" />
        ),

      }} />
      <Tabs.Screen name="Message" options={{
        headerShown: false,
        tabBarIcon: ({ color, size, focused }) => (
          focused ? <FontAwesome name="send" size={20} color="white" /> : <FontAwesome name="send-o" size={20} color="white" />
        ),
      }} />
      <Tabs.Screen name="Search" options={{
        headerShown: false,
        tabBarIcon: ({ color, size, focused }) => (
          focused ? <FontAwesome name="search" size={24} color="white" /> : <Feather name="search" size={24} color="white" />
        ),
      }} />
      <Tabs.Screen name="Profile" options={{
        headerShown: false,
        tabBarIcon: ({ color, size, focused }) => (
          focused ? <FontAwesome name="user-circle" size={24} color="white" /> : <FontAwesome name="user-circle-o" size={24} color="white" />
        ),
      }} />
    </Tabs>
  )
}
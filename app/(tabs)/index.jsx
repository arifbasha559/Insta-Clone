import { View, Text, FlatList, ScrollView } from 'react-native'
import React, { useEffect } from 'react'
import Story from '../../Components/Story'
import { SafeAreaView } from 'react-native-safe-area-context'
import Post from '../../Components/Post'
import { router } from 'expo-router'

const sty = [1,2,3,4,5,6,7,8,9,10] // Data for Stories
const postData = [1,2,3,4,5,6,7,8,9,10] // Data for Posts

// Component to render the Horizontal Stories List
const StoryList = () => (
  <FlatList
    data={sty}
    keyExtractor={(item) => `story-${item}`}
    horizontal
    showsHorizontalScrollIndicator={false}
    // Remove fixed width styles like '100vw' as they cause issues on mobile
    contentContainerStyle={{ gap: 15, paddingHorizontal: 10, paddingVertical: 10 }}
    
    renderItem={({ item }) => (
      <Story />
    )}
  />
);

const index = () => {
  // useEffect(()=>{
  //   router.push("./search")
  // })
  return (
    // Use SafeAreaView as the top-level container
    <SafeAreaView className="flex-1 bg-black text-white">
      <Text>Instagram</Text>
      <FlatList
        data={postData}
        keyExtractor={(item) => `post-${item}`}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<StoryList />}
        ListHeaderComponentStyle={{  maxHeight: 150 }}
        contentContainerStyle={{ 
          alignItems: 'center' 
        }} 
        renderItem={({ item }) => (
          <Post />
        )}
      />
    </SafeAreaView>
  )
}

export default index
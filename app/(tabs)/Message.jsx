import { AntDesign, Feather, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import prof from '../../assets/images/highlight.png'

const ICON_COLOR = 'white';
const TEXT_COLOR = 'white';

const MessageListItem = ({ item }) => (
  <TouchableOpacity className="flex-row items-center p-3 active:bg-gray-900"> 

    <View className="relative mr-3 ">
      <Image
        source={prof}
        className="w-14 h-14 rounded-full border border-gray-100"
        accessibilityLabel={`${item.user.name}'s profile picture`}
      />
      {item.isLive && (
        // Live/Active status circle 
        <View className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-red-500 border-2 border-black" />
      )}
    </View>
    <View className="flex-1 justify-center">
      <Text className="text-base font-semibold text-white">
        {item.user.name}
      </Text>
      <View className="flex-row items-center">
        <Text
          className={`text-sm ${item.unreadCount > 0 ? 'text-white font-bold' : 'text-gray-400'}`}
          numberOfLines={1}
        >
          {item.lastMessage}
        </Text>
        <Text className="text-gray-400 mx-1">•</Text>
        <Text className="text-xs text-gray-400">
          {item.time}
        </Text>
      </View>
    </View>

    {item.unreadCount > 0 && (
      <View className="w-2 h-2 rounded-full bg-blue-500 mr-2" />
    )}

    <TouchableOpacity className="p-2 ml-2">
      <Feather name="camera" size={24} color={ICON_COLOR} />
    </TouchableOpacity>
  </TouchableOpacity>
);

// --- Notes Component (Tuned for IG Notes/Stories) ---
const Notes = () => {
  return (
    <View className='items-center mr-2'>
      <View className='justify-center items-center size-20 relative bg-gray-800 rounded-full border-2 border-transparent'>
        <Text
          className={`py-1 px-2 absolute -top-2 z-20 bg-gray-700 rounded-lg text-xs font-semibold`}
          style={{ color: TEXT_COLOR }}
        >
          Note?
        </Text>
        <Image
          source={prof}
          style={{
            width: "90%",
            height: '90%',
            borderRadius: 100,
          }}
        />
      </View>
      <Text className='text-sm mt-1' style={{ color: TEXT_COLOR }}>UserName</Text>
    </View>)
}

// --- 2. Main Screen Component ---
const InstagramDMInboxScreen = () => {
  const iconColor = ICON_COLOR;
  const textColor = TEXT_COLOR;

  return (
    <SafeAreaView className="flex-1 bg-black"> 
      <StatusBar barStyle={'light-content'} />

      <View className="flex-row items-center justify-between p-3 border-b border-gray-800">

        <TouchableOpacity className="p-1">
          <Text className="text-3xl invisible text-white">a</Text>
        </TouchableOpacity>

        <View className="flex-row items-center">
          <Text className="text-xl font-bold text-white">expo_dev</Text>
          <AntDesign
            name="down"
            size={16}
            color={iconColor}
            style={{ marginLeft: 6 }}
          />
        </View>

        <TouchableOpacity className="p-1">
          <Ionicons name="create-outline" size={24} color={iconColor} />
        </TouchableOpacity>

      </View>


      <View className="p-3">
        <View className="bg-gray-800 rounded-lg p-2 flex-row items-center">
          <Text className="text-gray-400 mr-2">{'🔍'}</Text>
          <Text className="text-gray-400">Search</Text>
        </View>
      </View>

      <View className="p-3 border-b border-gray-800">
        <FlatList
          data={defaultDMData}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 15, paddingHorizontal: 5, paddingTop: 10 }}
          renderItem={({ item }) => <Notes item={item} />}
        />
      </View>

      <View className="flex-row items-center justify-between p-3">
        <Text className="font-semibold text-white">Messages</Text><Text className="text-blue-500 ">Requests</Text>
      </View>

      <FlatList
        data={defaultDMData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageListItem item={item} />}
      />
    </SafeAreaView>
  );
};

export default InstagramDMInboxScreen;


const defaultDMData = [
  {
    id: '1',
    user: {
      name: 'Dr. Jane Foster',
      avatar: 'https://via.placeholder.com/150/FF69B4/FFFFFF?text=JF',
    },
    lastMessage: 'Sent a reel.',
    time: '2m',
    unreadCount: 2,
    isLive: true,
  },
  {
    id: '2',
    user: {
      name: 'Tony Stark',
      avatar: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=TS',
    },
    lastMessage: 'You: 👍',
    time: '32m',
    unreadCount: 0,
    isLive: false,
  },
  {
    id: '3',
    user: {
      name: 'Captain America',
      avatar: 'https://via.placeholder.com/150/4682B4/FFFFFF?text=CA',
    },
    lastMessage: 'Active now',
    time: '1h',
    unreadCount: 0,
    isLive: true,
  },
  {
    id: '4',
    user: {
      name: 'Natasha Romanoff',
      avatar: 'https://via.placeholder.com/150/B22222/FFFFFF?text=NR',
    },
    lastMessage: 'Hey! I just saw your story.',
    time: '3h',
    unreadCount: 1,
    isLive: false,
  },
]; 
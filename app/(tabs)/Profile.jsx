import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  StatusBar,
} from 'react-native';
import {
  Feather,
  AntDesign,
  MaterialCommunityIcons,
  FontAwesome5,
  FontAwesome6,
} from '@expo/vector-icons'; // Import icons
import high from '../../assets/images/highlight.png'
import { SafeAreaView } from 'react-native-safe-area-context';
const { width } = Dimensions.get('window');
const POST_COLUMN_COUNT = 3;
const POST_IMAGE_SIZE = width / POST_COLUMN_COUNT;

// --- 1. Profile Data (Dummy) ---
const defaultProfileData = {
  username: 'expo_dev',
  profilePic: '../../assets/images/highlight.png',
  postsCount: 123,
  followersCount: '1.2M', // Use string for K/M
  followingCount: 543,
  fullName: 'Expo Developer',
  bio: 'Building awesome apps with React Native & Expo. Open source enthusiast.',
  website: 'expo.dev',
  highlights: [
    { id: '1', title: 'Work', image: 'https://via.placeholder.com/100/A78BFA/FFFFFF?text=W' },
    { id: '2', title: 'Travel', image: 'https://via.placeholder.com/100/FDBA74/FFFFFF?text=T' },
    { id: '3', title: 'Code', image: 'https://via.placeholder.com/100/34D399/FFFFFF?text=C' },
    { id: '4', title: 'New', image: 'https://via.placeholder.com/100/D1D5DB/FFFFFF?text=+' }, // Add new highlight
  ],
  posts: [
    { id: 'p1', imageUrl: 'https://picsum.photos/id/10/600/600' },
    { id: 'p2', imageUrl: 'https://picsum.photos/id/20/600/600' },
    { id: 'p3', imageUrl: 'https://picsum.photos/id/30/600/600' },
    { id: 'p4', imageUrl: 'https://picsum.photos/id/40/600/600' },
    { id: 'p5', imageUrl: 'https://picsum.photos/id/50/600/600' },
    { id: 'p6', imageUrl: 'https://picsum.photos/id/60/600/600' },
    { id: 'p7', imageUrl: 'https://picsum.photos/id/70/600/600' },
    { id: 'p8', imageUrl: 'https://picsum.photos/id/80/600/600' },
    { id: 'p9', imageUrl: 'https://picsum.photos/id/90/600/600' },
    { id: 'p10', imageUrl: 'https://picsum.photos/id/100/600/600' },
    { id: 'p11', imageUrl: 'https://picsum.photos/id/110/600/600' },
    { id: 'p12', imageUrl: 'https://picsum.photos/id/120/600/600' },
  ],
};

// --- 2. InstagramProfileScreen Component ---
const InstagramProfileScreen = ({ profileData = defaultProfileData }) => {
  const [activeTab, setActiveTab] = useState('posts'); // 'posts', 'reels', 'tagged'

  const renderPostItem = ({ item }) => (
    <TouchableOpacity style={{ width: POST_IMAGE_SIZE, height: POST_IMAGE_SIZE }} className="">
      <Image
        source={{ uri: item.imageUrl }}
        className="w-full h-full border-1 "
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-black">
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* --- Header --- */}
        <View className="flex-row items-center justify-between px-4 py-2 border-b border-gray-100 dark:border-gray-800">

          <TouchableOpacity className="mr-4">
            <AntDesign name="plus" size={24} color="white" className="dark:text-white" />
          </TouchableOpacity>
          <View className="flex-row items-center">
            <Text className="text-xl font-bold text-black dark:text-white mr-1 gap-20 flex items-center justify-center">
              {profileData.username}{"\t\t"} <AntDesign name="down" size={16} color="white" />
            </Text>
            <Feather name="chevron-down" size={16} color="black" className="dark:text-white" />
          </View>
          <View className="flex-row items-center">
            <TouchableOpacity className="mr-4">
              <FontAwesome6 name="threads" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Feather name="menu" size={24} color="white" className="dark:text-white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* --- Profile Info --- */}
        <View className="px-4 py-3">
          <View className="flex-row items-center justify-between mb-4">
            <Image
              source={ profileData.profilePic||high }
              className="w-20 h-20 rounded-full border border-gray-300 dark:border-gray-700"
            />
            <View className="flex-row flex-1 justify-around">
              <View className="items-center">
                <Text className="text-lg font-bold text-black dark:text-white">
                  {profileData.postsCount}
                </Text>
                <Text className="text-sm text-gray-600 dark:text-gray-400">Posts</Text>
              </View>
              <View className="items-center">
                <Text className="text-lg font-bold text-black dark:text-white">
                  {profileData.followersCount}
                </Text>
                <Text className="text-sm text-gray-600 dark:text-gray-400">Followers</Text>
              </View>
              <View className="items-center">
                <Text className="text-lg font-bold text-black dark:text-white">
                  {profileData.followingCount}
                </Text>
                <Text className="text-sm text-gray-600 dark:text-gray-400">Following</Text>
              </View>
            </View>
          </View>

          {/* Name and Bio */}
          <Text className="text-base font-bold text-black dark:text-white">
            {profileData.fullName}
          </Text>
          <Text className="text-sm text-black dark:text-white mt-1">
            {profileData.bio}
          </Text>
          {profileData.website && (
            <TouchableOpacity>
              <Text className="text-sm text-blue-500 mt-1">
                {profileData.website}
              </Text>
            </TouchableOpacity>
          )}

          {/* Action Buttons */}
          <View className="flex-row mt-4">
            <TouchableOpacity className="flex-1 bg-gray-200 dark:bg-gray-800 py-2 rounded-md mr-2 items-center">
              <Text className="font-bold text-sm text-black dark:text-white">
                Edit Profile
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-gray-200 dark:bg-gray-800 py-2 rounded-md items-center">
              <Text className="font-bold text-sm text-black dark:text-white">
                Share Profile
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="ml-2 bg-gray-200 dark:bg-gray-800 p-2 rounded-md">
              <Feather name="user-plus" size={18} color="white"  />
            </TouchableOpacity>
          </View>
        </View>

        {/* --- Highlights --- */}
        <View className="py-3 pl-4 border-b border-gray-100 dark:border-gray-800">
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={profileData.highlights}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity className="items-center mr-4">
                <Image
                  source={{ uri: item.image }}
                  className="w-16 h-16 rounded-full border border-gray-300 dark:border-gray-700 mb-1"
                />
                <Text className="text-xs text-black dark:text-white">
                  {item.title}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* --- Tab Navigation --- */}
        <View className="flex-row border-b border-gray-100 dark:border-gray-800 mt-2">
          <TouchableOpacity
            className={`flex-1 items-center py-2 ${activeTab === 'posts' ? 'border-b-2 border-black dark:border-white' : ''}`}
            onPress={() => setActiveTab('posts')}
          >
            <MaterialCommunityIcons
              name="grid"
              size={24}
              color={activeTab === 'posts' ? 'white' : 'gray'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 items-center py-2 ${activeTab === 'reels' ? 'border-b-2 border-black dark:border-white' : ''}`}
            onPress={() => setActiveTab('reels')}
          >
            <MaterialCommunityIcons
              name="movie-play-outline"
              size={24}
              color={activeTab === 'reels' ? 'white' : 'gray'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 items-center py-2 ${activeTab === 'tagged' ? 'border-b-2 border-black dark:border-white' : ''}`}
            onPress={() => setActiveTab('tagged')}
          >
            <FontAwesome5
              name="user-tag"
              size={24}
              color={activeTab === 'tagged' ? 'white' : 'gray'}
            />
          </TouchableOpacity>
        </View>

        {/* --- Post Grid --- */}
        {activeTab === 'posts' && (
          <FlatList
            data={profileData.posts}
            keyExtractor={(item) => item.id}
            renderItem={renderPostItem}
            numColumns={POST_COLUMN_COUNT}
            scrollEnabled={false} // Disable inner scroll, let parent ScrollView handle it
            contentContainerClassName="bg-[hsl(0,0%,10%)] "
          />
        )}
        {/* You would add similar FlatLists for reels and tagged if they had different data */}
        {activeTab === 'reels' && (
          <View className="flex-1 justify-center items-center mt-8">
            <Text className="text-lg text-gray-500 dark:text-gray-400">No Reels yet.</Text>
          </View>
        )}
        {activeTab === 'tagged' && (
          <View className="flex-1 justify-center items-center mt-8">
            <Text className="text-lg text-gray-500 dark:text-gray-400">No Tagged Posts yet.</Text>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
};

export default InstagramProfileScreen;
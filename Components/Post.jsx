import { FontAwesome } from '@expo/vector-icons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import React from 'react';
import { View, Text, Image, TouchableOpacity, useColorScheme } from 'react-native';
import high from '../assets/images/bg.png';
const defaultPostData = {
    id: '1',
    user: {
        username: 'expo_dev',
        profilePic: 'https://via.placeholder.com/150/FFC0CB/000000?text=EP',
    },
    postImage: 'https://via.placeholder.com/600x600/60A5FA/FFFFFF?text=Post+Image',
    likes: 1234,
    caption: 'Building beautiful cross-platform mobile apps with Expo and NativeWind is a breeze! #Expo #NativeWind',
    commentsCount: 56,
    location: 'App Development Studio',
};

const InstagramPostCard = ({ data = defaultPostData }) => {
    // Determine current color scheme to set icon color dynamically
    const colorScheme = useColorScheme();
    // Icon color should be black in light mode, white in dark mode
    const iconColor = colorScheme == 'dark' ? 'white' : 'black';

    return (
        <View className="bg-black rounded-none mb-4">

            {/* --- Post Header --- */}
            <View className="flex-row items-center justify-between p-3 pr-5">
                <View className="flex-row items-center">
                    <Image
                        source={{ uri: data.user.profilePic }}
                        className="w-8 h-8 rounded-full border border-gray-300"
                        accessibilityLabel={`${data.user.username}'s profile picture`}
                    />
                    <View className="ml-3">
                        <Text className="text-sm font-bold text-black dark:text-white">
                            {data.user.username}
                        </Text>
                        {data.location && (
                            <Text className="text-xs text-gray-500 dark:text-gray-400">
                                {data.location}
                            </Text>
                        )}
                    </View>
                </View>
                <TouchableOpacity className="p-1">
                    {/* Icon color now uses the determined theme color */}
                    <FontAwesome name="ellipsis-v" size={20} color={iconColor} />
                </TouchableOpacity>
            </View>

            {/* --- Post Image (Syntax error fixed here) --- */}
            <Image
                source={high}
                className="w-full aspect-auto" // Corrected className prop
                resizeMode="contain "
                accessibilityLabel="Post content image"
            />

            {/* --- Post Actions --- */}
            <View className="p-3">
                <View className="flex-row items-center justify-between">
                    <View className="flex-row gap-5">
                        {/* Icons use dynamic color */}
                        <TouchableOpacity><FontAwesome name="heart-o" size={24} color={iconColor} /></TouchableOpacity>
                        <TouchableOpacity><FontAwesome5 name="comment" size={24} color={iconColor} /></TouchableOpacity>
                        <TouchableOpacity><FontAwesome name="send-o" size={24} color={iconColor} /></TouchableOpacity>
                    </View>
                    <TouchableOpacity>
                        {/* Icon uses dynamic color */}
                        <FontAwesome name="bookmark-o" size={24} color={iconColor} />
                    </TouchableOpacity>
                </View>

                {/* Like Count */}
                <Text className="text-sm font-bold mt-2 text-black dark:text-white">
                    {data.likes.toLocaleString()} likes
                </Text>

                {/* Post Caption */}
                <View className="mt-1">
                    <Text className="text-sm text-black dark:text-white">
                        <Text className="font-bold">{data.user.username}</Text>{' '}
                        {data.caption}
                    </Text>
                </View>

            </View>
        </View>
    );
};

export default InstagramPostCard;
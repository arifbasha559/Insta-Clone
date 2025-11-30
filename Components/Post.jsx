import { FontAwesome } from '@expo/vector-icons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, useColorScheme, ActivityIndicator } from 'react-native';

const defaultPostitem = {
    id: 8024806,
    user: "Max_Gindele_Photography",
    user_id: 24136281,
    userImageURL: "https://cdn.pixabay.com/user/2023/05/29/00-22-02-630_250x250.jpg",
    largeImageURL: "https://pixabay.com/get/g5dd1fe9bf19d5dcf7ee7de1d4ec514887b5ca28c1cba7c11dcf536a95a5f0336ba37879ffdc4811646ceba03c14f29a9a5e45a33986ae6352ba91544787b4389_1280.jpg",
    tags: "great spotted woodpecker, nuthatch, bird, woodpecker",
    likes: 262,
    comments: 30,
    downloads: 70009,
    views: 82054,
};

const renderTags = (tagsString) => {
    if (!tagsString) return null;
    const tagsArray = tagsString.split(',').slice(0, 10);
    return (
        <View className="flex-row flex-wrap mt-2">
            {tagsArray.map((tag, index) => (
                <View
                    key={index.toString()}
                    className="bg-gray-200 dark:bg-gray-700 rounded-full px-2 py-1 mr-2 mb-1"
                >
                    <Text className="text-xs font-bold text-black dark:text-white">
                        {tag.trim()}
                    </Text>
                </View>
            ))}
        </View>
    );
};

const InstagramPostCard = ({ item = defaultPostitem }) => {
    const [loading, setLoading] = useState(true); // For skeleton loader
    const colorScheme = useColorScheme();
    const iconColor = colorScheme === 'dark' ? 'white' : 'black';

    if (!item.largeImageURL) return null;
    if (!item.userImageURL) {
        return null
    }
    return (
        <View className="bg-black rounded-none mb-4">

            {/* --- Post Header --- */}
            <View className="flex-row items-center justify-between p-3 pr-5">
                <View className="flex-row items-center">
                    <Image
                        source={{ uri: item.userImageURL }}
                        className="w-8 h-8 rounded-full border border-gray-300"
                        accessibilityLabel={`${item.user}'s profile picture`}
                    />
                    <View className="ml-3">
                        <Text className="text-sm font-bold text-black dark:text-white">{item.user}</Text>
                        <Text className="text-xs text-gray-500 dark:text-gray-400">{item.user_id}</Text>
                    </View>
                </View>
                <TouchableOpacity className="p-1">
                    <FontAwesome name="ellipsis-v" size={20} color={iconColor} />
                </TouchableOpacity>
            </View>

            {/* --- Post Image with Skeleton Loader --- */}
            <View className="w-full bg-gray-300 dark:bg-gray-700 justify-center items-center">
                {loading && <ActivityIndicator size="large" color="#999" className="absolute" />}
                <Image
                    source={{ uri: item.largeImageURL }}
                    style={{ width: '100%', aspectRatio: item.webformatWidth / item.webformatHeight }}
                    resizeMode="contain"
                    onLoadEnd={() => setLoading(false)}
                    accessibilityLabel="Post content image"
                />
            </View>

            {/* --- Post Actions --- */}
            <View className="p-3">
                <View className="flex-row items-center justify-between">
                    <View className="flex-row gap-5">
                        <TouchableOpacity className='flex-row items-center gap-2' >
                            <FontAwesome name="heart-o" size={24} color={iconColor} />
                            <Text className='text-white font-light'>{item.likes}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className='flex-row items-center gap-2' >
                            <FontAwesome5 name="comment" size={24} color={iconColor} />
                            <Text className='text-white font-light'>{item.comments}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className='flex-row items-center gap-2' >
                            <FontAwesome name="download" size={24} color={iconColor} />
                            <Text className='text-white font-light'>{item.downloads}</Text>
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity>
                        <FontAwesome name="bookmark-o" size={24} color={iconColor} />
                    </TouchableOpacity>
                </View>

                <Text className="text-sm font-bold mt-2 text-black dark:text-white">
                    {item.views.toLocaleString()} Views
                </Text>

                <View className="mt-1">
                    <Text className="text-sm text-white">
                        <Text className="font-bold">{item.user}</Text>{' '}
                    </Text>
                    {renderTags(item.tags)}
                </View>
            </View>
        </View>
    );
};

export default InstagramPostCard;

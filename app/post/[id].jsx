import { FontAwesome } from '@expo/vector-icons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, useColorScheme, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router'; // Added useRouter import
import { useSearchParams } from 'expo-router/build/hooks';

const defaultPostData = [
    {
        "id": 8024806,
        "pageURL": "https://pixabay.com/photos/great-spotted-woodpecker-nuthatch-8024806/",
        "type": "photo",
        "tags": "great spotted woodpecker, nuthatch, bird, woodpecker, animal, wildlife, plumage, branch, perched, nature, birdwatching, wildlife photography, nature photography, bird photography, photography",
        "previewURL": "https://cdn.pixabay.com/photo/2023/05/29/00/23/great-spotted-woodpecker-8024806_150.jpg",
        "previewWidth": 100,
        "previewHeight": 150,
        "webformatURL": "https://pixabay.com/get/g7d3410ee544e494290a0e81340e28e72a15e2021b25a8c151ccb831ccb831cc8afa21e62a7f6c79d1abaaa85ce1a286671f8988e65e9beb2aed042d450444531d65641_640.jpg",
        "webformatWidth": 426,
        "webformatHeight": 640,
        "largeImageURL": "https://pixabay.com/get/g5dd1fe9bf19d5dcf7ee7de1d4ec514887b5ca28c1cba7c11dcf536a95a5f0336ba37879ffdc4811646ceba03c14f29a9a5e45a33986ae6352ba91544787b4389_1280.jpg",
        "imageWidth": 5968,
        "imageHeight": 8960,
        "imageSize": 13907150,
        "views": 82054,
        "downloads": 70009,
        "collections": 200,
        "likes": 262,
        "comments": 30,
        "user_id": 24136281,
        "user": "Max_Gindele_Photography",
        "userImageURL": "https://cdn.pixabay.com/user/2023/05/29/00-22-02-630_250x250.jpg",
        "noAiTraining": false,
        "isAiGenerated": false,
        "isGRated": true,
        "isLowQuality": false,
        "userURL": "https://pixabay.com/users/24136281/"
    }
];

const { width: screenWidth } = Dimensions.get('window');

const Post = () => {
    // Initialize router instance
    const router = useRouter(); 
    
    const [isImageLoading, setIsImageLoading] = useState(true);
    const [data, setData] = useState(defaultPostData);
    const colorScheme = useColorScheme();
    const iconColor = colorScheme === 'dark' ? 'white' : 'black';
    const id = useSearchParams(); // Commented out to prevent errors if not in Expo Router environment

    const image = data[0] || {};
    const isValidImage = image.largeImageURL && image.imageWidth && image.imageHeight;

    let calculatedHeight = 0;
    if (isValidImage) {
        const aspectRatio = image.imageWidth / image.imageHeight;
        calculatedHeight = screenWidth / aspectRatio;
    }

    useEffect(() => {
        const func = async () => {
            if (id ) {
                setIsImageLoading(true); // Start loading state when fetch begins
                try {
                    const res = await fetch(`https://pixabay.com/api/?key=47897092-9c2f8cae15ca662cb2e33adf1&${id}`);
                    const raw = await res.json();
                    if (raw.hits && raw.hits.length > 0) {
                        setData(raw.hits);
                    }
                } catch (error) {
                    console.error("Fetch error:", error);
                }
            }
        };
        func();
    }, []);

    // Helper component to render tags
   const renderTags = (tagsString) => {
    if (!tagsString) return null;

    return (
        <View className="flex-row flex-wrap mt-2">
            {tagsString.split(',').map((tag, index) => (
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



    if (!isValidImage) {
        return (
            <SafeAreaView className="flex-1 justify-center items-center bg-black">
                <ActivityIndicator size="large" color="#ff0081" />
                <Text className="text-white mt-4">Loading Post Data...</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="bg-black flex-1 rounded-none ">

            {/* Header (Back Button, User Info, Ellipsis) */}
                    <TouchableOpacity 
                        onPress={() => router.back()} // Use router.back() for navigation
                        className="my-3  p-2 ml-3"
                    >
                        <FontAwesome name="chevron-left" size={24} color={iconColor} />
                    </TouchableOpacity>
            <View className="flex-row items-center justify-between p-3 pr-5">
                
                <View className="flex-row items-center">
                    {/* UPDATED: Back Button uses router.back() */}

                    {/* User Info (shifted slightly right by back button) */}
                    <Image
                        source={{ uri: image.userImageURL }}
                        className="w-8 h-8 rounded-full border border-gray-300"
                        accessibilityLabel={`${image.user}'s profile picture`}
                    />
                    <View className="ml-3">
                        <Text className="text-sm font-bold text-white">
                            {image.user}
                        </Text>
                        <Text className="text-xs text-gray-500">
                            {image.user_id}
                        </Text>
                    </View>
                </View>
                
                {/* Right Action: Ellipsis */}
                <TouchableOpacity className="p-1">
                    <FontAwesome name="ellipsis-v" size={20} color={iconColor} />
                </TouchableOpacity>
            </View>

            {/* Main Image and Loading Overlay */}
            <View style={{ height: calculatedHeight, width: '100%' }}>
                {/* Loading Screen Overlay */}
                {isImageLoading && (
                    <View 
                        style={{ height: calculatedHeight }} 
                        className="absolute inset-0 justify-center items-center bg-[hsl(0,0%,5%)] z-10"
                    >
                        <ActivityIndicator size="large" color="#ff0081" />
                        <Text className="text-gray-400 mt-2">Loading full image...</Text>
                    </View>
                )}
                
                {/* Image Component */}
                <Image
                    source={{ uri: image.largeImageURL }}
                    className="w-full"
                    style={{ 
                        height: calculatedHeight, 
                        opacity: isImageLoading ? 0 : 1, // Hide image until loaded
                    }}
                    resizeMode="contain"
                    accessibilityLabel="Post content image"
                    onLoadEnd={() => setIsImageLoading(false)}
                    onError={(error) => {
                        console.warn("Image load failed. URL:", image.largeImageURL, "Error:", error.nativeEvent.error);
                        setIsImageLoading(false); 
                    }}
                />
            </View>

            {/* Footer (Actions and Details) */}
            <View className="p-3">
                {/* Action Icons */}
                <View className="flex-row items-center justify-between">
                    <View className="flex-row gap-5">
                        <TouchableOpacity className='flex-row items-center gap-2' >
                            <FontAwesome name="heart-o" size={24} color={iconColor} />
                            <Text className='text-white font-light'>{image.likes}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className='flex-row items-center gap-2' >
                            <FontAwesome5 name="comment" size={24} color={iconColor} />
                            <Text className='text-white font-light'>{image.comments}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className='flex-row items-center gap-2' >
                            <FontAwesome name="download" size={24} color={iconColor} />
                            <Text className='text-white font-light'>{image.downloads}</Text>
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity>
                        <FontAwesome name="bookmark-o" size={24} color={iconColor} />
                    </TouchableOpacity>
                </View>

                {/* Likes Count */}
                <Text className="text-sm font-bold mt-2 text-white">
                    {image.views.toLocaleString()} Views
                </Text>

                {/* Tags and Description Area */}
                <View className="mt-1">
                    {/* Display user and tags */}
                    <Text className="text-sm text-white">
                        <Text className="font-bold">{image.user}</Text>{' '}
                        {/* Tags are rendered below the user name for better layout */}
                    </Text>
                    {renderTags(image.tags)}
                </View>

            </View>
        </SafeAreaView>
    );
};

export default Post;
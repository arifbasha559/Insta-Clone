import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Dimensions, ActivityIndicator, Image, FlatList, Alert, Animated } from 'react-native';
import { Video } from 'expo-av';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, Feather, Ionicons } from '@expo/vector-icons';



const { height, width } = Dimensions.get('window');
const PIXABAY_API_KEY = '47897092-9c2f8cae15ca662cb2e33adf1';
const DEFAULT_QUERY = 'anime';
const VIDEO_HEIGHT = height; // Full screen height

// --- Define AnimatedFlatList in the Module Scope (Best Practice) ---
const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);
// -------------------------------------------------------------------


// --- API Fetch Function (Unchanged) ---
const fetchVideosFromApi = async (searchQuery, setData, setLoading) => {
  // ... (unchanged fetch logic) ...
  setLoading(true);
  const finalQuery = searchQuery.trim() || DEFAULT_QUERY;
  try {
    const url = `https://pixabay.com/api/videos/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(finalQuery)}&per_page=15&orientation=horizontal`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.hits) {
      const videos = data.hits.map(item => ({
        id: item.id,
        user: item.user,
        userImageURL: item.userImageURL,
        likes: item.likes,
        comments: item.comments,
        tags: item.tags,
        videoUrl: item.videos.small.url,
      }));
      setData(videos);
    } else {
      setData([]);
    }
  } catch (error) {
    console.error('Pixabay Video API Error:', error);
    Alert.alert('Error', 'Failed to fetch videos from the server.');
    setData([]);
  } finally {
    setLoading(false);
  }
};


const ReelItem = ({ item, isVisible, index, scrollY }) => {
  // ... (ReelItem logic is unchanged) ...
  const videoRef = useRef(null);
  const [status, setStatus] = useState({});

  // The component's position relative to the scroll view: index * VIDEO_HEIGHT
  const itemPosition = index * VIDEO_HEIGHT;

  // Interpolate opacity and translation based on scroll position
  const translateY = scrollY.interpolate({
    inputRange: [itemPosition - VIDEO_HEIGHT, itemPosition, itemPosition + VIDEO_HEIGHT],
    // The overlay moves down as the screen scrolls up
    outputRange: [VIDEO_HEIGHT / 2, 0, -VIDEO_HEIGHT / 2],
    extrapolate: 'clamp',
  });

  // Fade out as it leaves the center
  const opacity = scrollY.interpolate({
    inputRange: [itemPosition - VIDEO_HEIGHT / 2, itemPosition, itemPosition + VIDEO_HEIGHT / 2],
    outputRange: [0.2, 1, 0.2],
    extrapolate: 'clamp',
  });

  // --- SPECIAL CASE: Third Video's Overlay on Fourth Screen ---
  // If the *next* item (index + 1) is starting to become visible (i.e., scrollY > itemPosition)
  let specialOpacity = opacity;
  let specialTranslateY = translateY;

  if (index === 2) { // The third video (index 2)
    const nextItemPosition = (index + 1) * VIDEO_HEIGHT;

    // This overlay should linger and partially cover the 4th video (index 3).
    // It reaches half screen height (VIDEO_HEIGHT / 2) when the 4th video is fully centered.
    specialTranslateY = scrollY.interpolate({
      inputRange: [itemPosition, nextItemPosition, nextItemPosition + VIDEO_HEIGHT],
      outputRange: [0, VIDEO_HEIGHT / 2, VIDEO_HEIGHT * 2], // Lingers at 1/2 height then disappears
      extrapolate: 'clamp',
    });

    // Fade out slightly less aggressively
    specialOpacity = scrollY.interpolate({
      inputRange: [itemPosition, nextItemPosition, nextItemPosition + VIDEO_HEIGHT / 2],
      outputRange: [1, 0.7, 0], // Stays at 70% opacity even on the next screen's transition
      extrapolate: 'clamp',
    });
  }


  // Effect to control playback: play if visible
  useEffect(() => {
    if (videoRef.current) {
      if (isVisible) {
        videoRef.current.playAsync();
      } else {
        videoRef.current.pauseAsync();
        videoRef.current.setPositionAsync(0);
      }
    }
  }, [isVisible]);
  if (!item.videoUrl ) {
    return null
  }
    // console.log(item.videoUrl)

  return (
    <View style={{ height, width }} className="relative bg-black">

      {/* --- Video Player --- */}
      <View style={{ height, width, justifyContent: 'center', alignItems: 'center', backgroundColor: 'black' }}>
        <Video
          ref={videoRef}
          style={{ height, width }}
          source={{ uri: item.videoUrl }}
          resizeMode={'contain'}
          isLooping
          shouldPlay={isVisible}
          onPlaybackStatusUpdate={setStatus}
        />
      </View>

      {/* --- Animated Overlay Container --- */}
      <Animated.View
        style={[
          { height, width },
          { transform: [{ translateY: specialTranslateY }] },
          { opacity: specialOpacity }
        ]}
        className="absolute inset-0 justify-between p-4 pt-4"
        // Ensure the overlay is always above the video
        pointerEvents={isVisible ? 'auto' : 'none'}
      >
        {status.isBuffering && (
          <ActivityIndicator size="large" color="blue" style={{ position: 'absolute', top: '50%', left: '50%' }} />
        )}
        {/* Top Header */}
        <View className="flex-row justify-between items-center">
          <Text className="text-xl font-bold text-white">Reels</Text>
          <TouchableOpacity>
            <Feather name="camera" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Bottom User Info and Side Icons */}
        <View className="flex-row items-end justify-between mb-20">

          {/* Left Side: User Info & Caption */}
          <View className="w-4/5">
            <View className="flex-row items-center mb-2">
              <Image
                source={{ uri: item.userImageURL || 'https://via.placeholder.com/150/FFFFFF/000000?text=U' }}
                className="w-8 h-8 rounded-full border border-white/50"
              />
              <Text className="text-white font-semibold ml-2">{item.user}</Text>
            </View>
            <Text className="text-white text-sm opacity-80" numberOfLines={2}>
              #{item.tags.split(',')[0]} {item.tags.split(',')[1] || ''}
            </Text>
          </View>

          {/* Right Side: Action Icons */}
          <View className="items-center">
            <TouchableOpacity className="mb-4 items-center">
              <AntDesign name="heart" size={28} color="white" />
              <Text className="text-white text-xs mt-1">{item.likes}</Text>
            </TouchableOpacity>
            <TouchableOpacity className="mb-4 items-center">
              <Ionicons name="chatbubble-outline" size={28} color="white" />
              <Text className="text-white text-xs mt-1">{item.comments}</Text>
            </TouchableOpacity>
            <TouchableOpacity className="mb-4">
              <Feather name="send" size={28} color="white" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Feather name="more-vertical" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      {/* Play/Pause Indicator */}
      {status.isLoaded && !status.isPlaying && (
        <View className="absolute inset-0 justify-center items-center">
          <Ionicons name="play-circle" size={80} color="rgba(255,255,255,0.7)" />
        </View>
      )}
    </View>
  );
};


// --- 2. Main Reels Screen Component (FINAL CODE) ---
const ReelsScreen = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentVisibleIndex, setCurrentVisibleIndex] = useState(0);

  // --- Crucial: Animated Value to track scroll ---
  const scrollY = useRef(new Animated.Value(0)).current;

  const fetchVideos = useCallback(() => {
    fetchVideosFromApi(DEFAULT_QUERY, setVideos, setLoading);
  }, []);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  // Viewability Config to manage video playback (separate from UI animation)
  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 70,
  }).current;

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems?.length > 0) {
      // Update the index for playback control
      setCurrentVisibleIndex(viewableItems[0].index);
    }
  }, []);

  // Handler to capture the native scroll event and map it to our Animated.Value
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: true }
  );

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-black justify-center items-center">
        <ActivityIndicator size="large" color="#FF0081" />
        <Text className="text-white mt-4">Loading Reels...</Text>
      </SafeAreaView>
    );
  }

  if (videos?.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-black justify-center items-center">
        <Text className="text-white text-lg">No videos found. Check API key or query.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-black">
      <AnimatedFlatList
        data={videos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <ReelItem
            item={item}
            isVisible={index === currentVisibleIndex}
            index={index}
            scrollY={scrollY} // Pass the Animated value
          />
        )}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={height}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}

        // --- Animation Trigger ---
        onScroll={handleScroll}
        scrollEventThrottle={16} // Standard frame rate for smooth animation
      />
    </SafeAreaView>
  );
};

export default ReelsScreen;
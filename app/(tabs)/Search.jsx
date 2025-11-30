import React, { useEffect, useState, useCallback, useRef, memo, useMemo } from "react";
import { View, Text, Image, TouchableOpacity, Dimensions, ActivityIndicator, TextInput, Animated, Alert, RefreshControl } from "react-native";
import MasonryList from '@react-native-seoul/masonry-list';
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, Ionicons } from "@expo/vector-icons";
import PopupPost from "../../Components/PopupPost";
import { router } from "expo-router";

const PIXABAY_API_KEY = '47897092-9c2f8cae15ca662cb2e33adf1';
const GRID_COLUMNS = 2;
const DEFAULT_QUERY = 'photography';
const { width } = Dimensions.get('window');

const fetchWithRetry = async (url, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response;
    } catch (error) {
      console.warn(`Attempt ${i + 1} failed: ${error.message}. Retrying...`);
      if (i === retries - 1) throw new Error("Network request failed after multiple retries.");
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
    }
  }
};

const searchImagesApi = async (searchQuery, setData, setLoading) => {
  setLoading(true);
  const finalQuery = searchQuery.trim() || DEFAULT_QUERY;

  try {
    const url = `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(finalQuery)}&per_page=200`;
    const response = await fetchWithRetry(url);
    const data = await response.json();

    if (data.hits) {
      setData(data.hits);
    } else {
      setData([]);
      Alert.alert("No Results", "No images found for your search term.");
    }

  } catch (error) {
    console.error("Final Image Fetch Error:", error);
    setData([]);
    Alert.alert("Network Error", "Could not connect to Pixabay. Please check your internet connection or try again later.");
  } finally {
    setLoading(false);
  }
};

const item = ({ image }) => {
  if (!image?.webformatURL) return null;

  const itemWidth = (width / GRID_COLUMNS) - 10;
  const scaledHeight = image.webformatHeight / (image.webformatWidth / itemWidth);

  const [loaded, setLoaded] = useState(false);
  const fadeAnim = useMemo(() => new Animated.Value(0), []);
  useEffect(() => {
    if (loaded) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [loaded, fadeAnim]);
  return (
    <TouchableOpacity
      className="overflow-hidden mt-2 relative rounded-lg"
      style={{ marginHorizontal: 5 }}
      onPress={() => { router.push(`/post/${image.id}`) }}
    >
      <View
        style={{
          width: itemWidth,
          height: scaledHeight,
          borderRadius: 12,
        }}
        className="animate-pulse"
      />

      <Animated.Image
        source={{ uri: image.webformatURL }}
        style={{
          width: itemWidth,
          height: scaledHeight,
          position: "absolute",
          opacity: fadeAnim,
        }}
        resizeMode="cover"
        onError={() => console.log(`Error loading image: ${image.id}`)}
        onLoad={() => setLoaded(true)}
        className="rounded-lg"
      />
    </TouchableOpacity>
  );
}

const GalleryItem = memo(item, (prev, next) => prev.image.id === next.image.id);

const ImagesScreen = () => {
  const [Data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  // popup state (super lightweight)

  const [refreshing, setRefreshing] = useState(false);

  const searchImages = useCallback(async () => {
    setRefreshing(true);
    await searchImagesApi(query, setData, setLoading);
    setRefreshing(false);
  }, [query]);

  useEffect(() => {
    searchImagesApi(DEFAULT_QUERY, setData, setLoading);
  }, []);
  const renderMasonryItem = useCallback(
    ({ item }) => <GalleryItem image={item} />,
    []
  );
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-black">
      <View className="flex-1 items-center min-h-screen">

        {/* Header */}
        <View className="p-3 w-full border-b border-gray-100 dark:border-gray-800">
          <View className="bg-[hsl(0,0%,20%)] rounded-xl flex-row items-center h-10 px-3">
            <Feather name="search" size={20} color="#9ca3af" />
            <TextInput
              className="flex-1 ml-2 text-base text-black dark:text-white"
              placeholder="Search photography..."
              placeholderTextColor="#9ca3af"
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={searchImages}
              returnKeyType="search"
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery("")} className="p-1">
                <Ionicons name="close-circle" size={20} color="#9ca3af" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Main UI */}
        {loading ? (
          <ActivityIndicator size="large" color="#ff0081" className="mt-10" />
        ) : Data.length === 0 ? (
          <View className="flex-1 justify-center items-center p-8">
            <Ionicons name="warning-outline" size={60} color="#ff0081" />
            <Text className="mt-4 text-xl font-bold text-white  text-center">
              Load Failed or No Results
            </Text>
            <Text className="text-gray-500 text-center mt-2">
              Could not fetch images. Tap below to try again.
            </Text>
            <TouchableOpacity
              onPress={() => searchImagesApi(DEFAULT_QUERY, setData, setLoading)}
              className="mt-4 px-4 py-2 bg-[#ff0081] rounded-lg"
            >
              <Text className="text-white font-bold">Retry Load</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <MasonryList
            data={Data}
            keyExtractor={(item) => item.id.toString()}
            numColumns={GRID_COLUMNS}
            renderItem={renderMasonryItem}
            showsVerticalScrollIndicator={false}
            initialNumToRender={20}
            maxToRenderPerBatch={20}
            windowSize={5}
            removeClippedSubviews={true}
            estimatedItemSize={300}
            contentContainerStyle={{ paddingHorizontal: 1, paddingBottom: 50 }}
            onRefresh={searchImages}
            refreshing={refreshing}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={searchImages}
                tintColor="#ff0081" 
                colors={["#ff0081"]}
                progressBackgroundColor="#1f2937" 
              />
            }
          />
        )}
      </View>


    </SafeAreaView>
  );
};

export default ImagesScreen;

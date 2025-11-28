import React, { useEffect, useState, useCallback } from "react";
import { View, Text, Image, TouchableOpacity, Dimensions, ActivityIndicator, TextInput } from "react-native";
// Import the MasonryList component
import MasonryList from '@react-native-seoul/masonry-list';
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, Ionicons } from "@expo/vector-icons";

// --- CONFIGURATION & CONSTANTS ---
const PIXABAY_API_KEY = '47897092-9c2f8cae15ca662cb2e33adf1';
// MasonryList manages sizing, but we define the number of columns
const GRID_COLUMNS = 2;
const { width } = Dimensions.get('window');



// --- 1. Gallery Grid Item Component (Simplified for Masonry) ---
const GalleryItem = ({ image }) => {
  // MasonryList expects items to manage their own height based on the image's aspect ratio.
  if (!image.webformatURL) return null;

  // We calculate the scaled height to ensure correct initial rendering
  const itemWidth = (width / GRID_COLUMNS) - 10; // Subtract padding/margin
  const scaledHeight = image.webformatHeight / (image.webformatWidth / itemWidth);

  return (
    <TouchableOpacity
      style={{ margin: 5 }} // Use margin/padding instead of fixed itemWidth/height
      className="overflow-hidden relative rounded-md"
      onPress={() => console.log('Image details tapped:', image.id)}
    >
      {/* Image */}
      <Image
        source={{ uri: image.webformatURL }}
        style={{ width: '100%', height: scaledHeight }} // Crucial: Set dynamic height
        className="w-full shadow-lg"
        resizeMode="cover"
      />


    </TouchableOpacity>
  );
};

// --- 2. Main Screen Component ---
const ImagesScreen = () => {
  const [Data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const searchImages = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=photography&per_page=200`
      );
      const data = await response.json();
      setData(data.hits);
    } catch (error) {
      console.error("Error fetching images:", error);
      alert("Error fetching images. Check your network.");
    } finally {
      setLoading(false);
    }
  }, []);
  const handleSearch = () => {
    searchImages(query);
  };
  useEffect(() => {
    searchImages();
  }, [searchImages]);

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-black">
      <View className="flex-1 items-center min-h-screen">

        {/* --- Gallery Header --- */}
        <View className="p-3 px-10 w-full rounded-lg border-b border-gray-100 dark:border-gray-800">
          <View className="bg-gray-100 dark:bg-gray-800 rounded-xl flex-row items-center h-10 px-3">
            <Feather name="search" size={20} color="#9ca3af" />
            <TextInput
              className="flex-1 ml-2 text-base text-black dark:text-white"
              placeholder="Search"
              placeholderTextColor="#9ca3af"
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={handleSearch} // Trigger search on keyboard submit
              returnKeyType="search"
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')} className="p-1">
                <Ionicons name="close-circle" size={20} color="#9ca3af" />
              </TouchableOpacity>
            )}
          </View>
        </View>
        {loading ? (
          <ActivityIndicator size="large" color="#ff0081" className="mt-10" />
        ) : (
          /* --- Image Grid (Using MasonryList) --- */
          <MasonryList
            data={Data}
            keyExtractor={(item) => item.id.toString()}
            numColumns={GRID_COLUMNS}
            showsVerticalScrollIndicator={false}
            // MasonryList uses renderItem differently, it gets the item directly
            renderItem={({ item }) => <GalleryItem image={item} />}
            contentContainerStyle={{ paddingHorizontal: 5, paddingBottom: 50 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default ImagesScreen;
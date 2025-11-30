import { View, Text, FlatList, RefreshControl, Alert, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import Story from '../../Components/Story';
import { SafeAreaView } from 'react-native-safe-area-context';
import Post from '../../Components/Post';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';



SplashScreen.preventAutoHideAsync();

const sty = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const PIXABAY_API_KEY = '47897092-9c2f8cae15ca662cb2e33adf1';
const DEFAULT_QUERY = 'photography';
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

// ✔ Fixed: Proper React component
const StoryList = ({ data = sty }) => {
  const filteredData = data.filter(item => item.userImageURL && item.userImageURL.trim() !== '');

  return (
    <View>
      <View className='flex justify-between items-center w-screen px-5 flex-row'>
        <Feather name='plus' size={30} color='white' className='' />
        <Image
          className='w-60 h-8  '
          maxHeight={100}
          resizeMode='contain'
          source={require('../../assets/Vector.png')} />
        <View className='size-fit relative '>

          <Feather name='heart' size={25} color='white' className='' >
          </Feather>
            <View className="absolute top-0 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-black" />
        </View>
      </View>
      <FlatList
        data={filteredData}
        keyExtractor={(item, index) => `story-${index}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 15, paddingHorizontal: 10, paddingVertical: 10 }}
        renderItem={({ item }) => <Story item={item} />}
      />
    </View>
  );
};

const searchImagesApi = async (setData, setLoading, isMounted) => {
  setLoading(true);
  const finalQuery = DEFAULT_QUERY;

  try {
    const url = `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(finalQuery)}&per_page=50`;
    const response = await fetchWithRetry(url);
    const data = await response.json();

    if (!isMounted.current) return; // safety check

    if (data.hits) {
      setData(data.hits);
    } else {
      setData([]);
      Alert.alert("No Results", "No images found.");
    }
  } catch (error) {
    if (!isMounted.current) return;
    console.error("Image Fetch Error:", error);
    setData([]);
    Alert.alert("Network Error", "Pixabay connection failed.");
  } finally {
    if (isMounted.current) setLoading(false);
  }
};

const Index = () => {
  const [Data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  // ✔ Prevents state updates before mount
  const isMounted = React.useRef(true);

  useEffect(() => {
    isMounted.current = true;

    searchImagesApi(setData, setLoading, isMounted);

    return () => {
      isMounted.current = false;
    };
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    setTimeout(() => {
      if (isMounted.current) setRefreshing(false);
    }, 1500);
  }, []);
  // The name you want to use in your StyleSheet (e.g., fontFamily: 'InstagramSans')
  const FONT_FAMILY_NAME = 'Instagram';

  const [fontsLoaded] = useFonts({
    [FONT_FAMILY_NAME]: require('../../assets/Instagram.otf'), // Use the imported variable as the value
  });
  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);
  if (!fontsLoaded) {
    return null; // Or a loading screen component
  }
  return (
    <SafeAreaView className="flex-1 bg-black">

      {loading ? (
        <ActivityIndicator size="large" color="#ff0081" className="mt-10" />
      ) : Data.length === 0 ? (
        <View className="flex-1 justify-center items-center p-8">
          <Ionicons name="warning-outline" size={60} color="#ff0081" />
          <Text className="mt-4 text-xl font-bold text-white text-center">
            Load Failed or No Results
          </Text>
          <Text className="text-gray-400 text-center mt-2">
            Could not fetch images. Tap below to try again.
          </Text>
          <TouchableOpacity
            onPress={() => searchImagesApi(setData, setLoading, isMounted)}
            className="mt-4 px-4 py-2 bg-[#ff0081] rounded-lg"
          >
            <Text className="text-white font-bold">Retry Load</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={Data}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}

          // ⭐ Correct usage — proper component
          ListHeaderComponent={<StoryList data={Data} />}
          ListHeaderComponentStyle={{ maxHeight: 160, borderBottomColor: '#282828', borderBottomWidth: 1 }}

          contentContainerStyle={{ alignItems: 'center' }}

          renderItem={({ item }) => <Post item={item} />}

          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={["#ffffff"]}            // Android spinner
              tintColor="#ffffff"             // iOS spinner
              progressBackgroundColor="#000"  // Android background
            />
          }
        />
      )}
    </SafeAreaView>
  );
};

export default Index;

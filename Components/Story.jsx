import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { Image, ImageBackground } from 'expo-image'
import prof from '../assets/images/highlight.png'
import storybg from '../assets/images/storybg.png'
const Story = ({ item }) => {
    
    return (
        <TouchableOpacity  className='overflow-hidden mr-1 '>
            <View>

                <ImageBackground
                    source={storybg}
                    style={{
                        width: 90,
                        height: 90,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: 100,
                        overflow: 'hidden',
                        padding: 5,
                    }}
                ><View className='justify-center items-center w-full h-full bg-black rounded-full'>

                        <Image
                            source={{ uri: item.userImageURL }}
                            style={{
                                width: "90%",
                                height: '90%',
                                borderRadius: 100,
                            }}
                        />
                    </View>
                   
                </ImageBackground>
                <Text className='text-white text-center text-nowrap'>{item?.user.slice(0, 9)}</Text>
            </View>
        </TouchableOpacity>

    )
}

export default Story
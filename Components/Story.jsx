import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { Image, ImageBackground } from 'expo-image'
import prof from '../assets/images/highlight.png'
import storybg from '../assets/images/storybg.png'
const Story = ({ profile, IsSeen, Url }) => {
    return (
        <Link href={`/Story/${Url}`} className='overflow-hidden mr-1 '>
            <View>

                <ImageBackground
                    source={!IsSeen ? storybg : null}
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
                            source={profile || prof}
                            style={{
                                width: "90%",
                                height: '90%',
                                borderRadius: 100,
                            }}
                        />
                    </View>
                </ImageBackground>
                <Text className='text-white text-center'>UserName</Text>
            </View>
        </Link>

    )
}

export default Story
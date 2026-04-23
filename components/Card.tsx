import { View, Text, TouchableOpacity, Image, ImageSourcePropType } from 'react-native'
import React from 'react'
import icons from '@/constants/icons'
import images from '@/constants/images'
import { Property } from '@/lib/properties'

interface Props {
    property: Property
    onPress?: () => void
}

function formatPrice(price: number) {
  return `$${price.toLocaleString()}`
}

function getPropertyImageSource(image: string): ImageSourcePropType {
  if (!image) {
    return images.newYork
  }

  return { uri: image }
}

export const FeaturedCard = ({ property, onPress }: Props) => {
  return (
    <TouchableOpacity onPress={onPress} className='flex flex-col items-start w-60 h-80 relative'>
        <Image source={getPropertyImageSource(property.image)} className='size-full rounded-2xl'/>
        <Image source={images.cardGradient} className='size-full rounded-2xl absolute bottom-0'/>

        <View className='flex flex-row items-center bg-white/90 px-3 py-1.5 rounded-full absolute top-5 right-5'>
            <Image source={icons.star} className='size-3.5'/>
            <Text className='text-xs font-rubik-bold text-primary-300 ml-1'>{property.rating.toFixed(1)}</Text>
        </View>
        <View className='flex flex-col items-start absolute bottom-5 inset-x-5'>
            <Text className='text-xl font-rubik-extrabold text-white' numberOfLines={1}>{property.name}</Text>
            <Text className='text-base font-rubik text-white' numberOfLines={1}>
                {property.address}, {property.city}
            </Text>

            <View className='flex flex-row items-center justify-between w-full'>
                <Text className='text-xl font-rubik-extrabold text-white'>{formatPrice(property.price)}</Text>
                <Image source={icons.heart} className='size-5'/>
            </View>
        </View>
    </TouchableOpacity>
  )
}

export const Card = ({ property, onPress }: Props) => {
    return (
    <TouchableOpacity onPress={onPress} className='flex-1 mt-4 rounded-2xl bg-white px-3 py-4 shadow-lg shadow-black-100/70 relative'>
      <View className='flex flex-row items-center absolute px-2 top-5 right-5 bg-white/90 p-1 rounded-full z-50'>
            <Image source={icons.star} className='size-3.5'/>
            <Text className='text-xs font-rubik-bold text-primary-300 ml-1'>{property.rating.toFixed(1)}</Text>
        </View>

        <Image source={getPropertyImageSource(property.image)} className='w-full h-40 rounded-xl'/>
        <View className='flex flex-col mt-2'>
            <Text className='text-base font-rubik-bold text-black-300' numberOfLines={1}>{property.name}</Text>
            <Text className='text-xs font-rubik text-black-200' numberOfLines={1}>
                {property.address}, {property.city}
            </Text>

            <View className='flex flex-row items-center justify-between mt-2'>
                <Text className='text-base font-rubik-bold text-primary-300'>{formatPrice(property.price)}</Text>
                <Image source={icons.heart} className='h-5 w-5 mr-2' tintColor='#191d31'/>
            </View>
        </View>
    </TouchableOpacity>
  )
}

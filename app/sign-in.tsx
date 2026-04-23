import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import images from '@/constants/images'
import icons from '@/constants/icons'
import { useGlobalContext } from '@/lib/global-provider'
import { login } from '@/lib/auth'

const SignIn = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { refetch } = useGlobalContext()

  const handleLogin = async ()=>{
    if (isSubmitting) return

    try {
      setIsSubmitting(true)
      const user = await login()

      if (user) {
        await refetch()
        router.replace('/')
        return
      }

      Alert.alert("Error", "Unable to sign in right now. Check your auth server settings and try again.")
    } catch (error) {
      console.error(error)
      Alert.alert("Error", "Something went wrong")
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <SafeAreaView className='bg-white h-full'>
      <ScrollView contentContainerClassName='h-full'>
        <Image source={images.onboarding} className='w-full h-4/6' resizeMode='contain'/>

        <View className='px-10'>
          <Text className='text-base text-center uppercase font-rubik text-black-200'>Welcome to Restate</Text>

          <Text className='text-3xl font-rubik-bold text-black-300 text-center mt-2'>
            Lets get closer to {"\n"}
            <Text className='text-primary-300'>Your Ideal Home</Text>
          </Text>

          <Text className='text-lg font-rubik text-black-200 text-center mt-12'>Login to Reastate with Google</Text>

          <TouchableOpacity
            onPress={handleLogin}
            disabled={isSubmitting}
            className='bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-5'
          >
            <View className='flex flex-row items-center justify-center'>
              <Image
                source={icons.google}
                className='w-5 h-5'
                resizeMode='contain'
              />
              <Text className='text-lg font-rubik-bold text-black-300 ml-2'>
                {isSubmitting ? 'Signing In...' : 'Continue with Google'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SignIn

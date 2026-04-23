import { View, Text, Image, TouchableOpacity, Alert, ScrollView, ImageSourcePropType } from 'react-native'
import React, { useState } from 'react'
import { router } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useGlobalContext } from '@/lib/global-provider'
import { logout } from '@/lib/auth'
import icons from '@/constants/icons'
import images from '@/constants/images'
import { settings } from '@/constants/data'


interface SettingsItemsProps {
  icon: ImageSourcePropType,
  title: string,
  onPress: () => void,
  textStyle?: string,
  showArrow?: boolean
}

const SettingsItem = ({icon , title , onPress , textStyle , showArrow = true}: SettingsItemsProps) => (
  <TouchableOpacity onPress={onPress} className='flex flex-row items-center justify-between py-3'>
    <View className='flex flex-row items-center gap-3'>
      <Image source={icon} className='size-6'/>
      <Text className={`text-lg font-rubik-medium text-black-300 ${textStyle}`}>{title}</Text>
    </View>
    {showArrow && <Image source={icons.rightArrow} className='size-5'/>}
  </TouchableOpacity>
)

const Profile = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { user, refetch } = useGlobalContext()
  const profileImageSource: ImageSourcePropType = user?.avatar
    ? { uri: user.avatar }
    : images.avatar

  const showComingSoon = (title: string) => {
    Alert.alert(title, `${title} is not connected yet.`)
  }

  const handleEditProfile = () => {
    Alert.alert('Profile details', user?.email ?? 'No email is available for this account.')
  }

  const handleSignOut = async () => {
    if (isSubmitting) return

    try {
      setIsSubmitting(true)
      await logout()
      await refetch()
      router.replace('/sign-in')
    } catch (error) {
      console.error(error)
      Alert.alert('Error', 'Unable to sign out right now')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <SafeAreaView className='h-full bg-white'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerClassName='pb-32 px-7'
      >
        <View className='flex flex-row items-center justify-between mt-5'>
          <Text className='text-xl font-rubik-bold'>Profile</Text>
          <TouchableOpacity onPress={() => showComingSoon('Notifications')}>
            <Image source={icons.bell} className='size-5'/>
          </TouchableOpacity>
        </View>

        <View className='flex-row justify-center flex mt-5'>
          <View className='flex flex-col items-center'>
            <View className='relative'>
              <Image source={profileImageSource} className='size-44 rounded-full'/>
              <TouchableOpacity
                onPress={handleEditProfile}
                className='absolute bottom-2 right-2 items-center justify-center rounded-full bg-white p-2'
              >
                <Image source={icons.edit} className='size-5'/>
              </TouchableOpacity>
            </View>
            <Text className='text-2xl font-rubik-bold mt-2'>{user?.name}</Text>
            <Text className='text-base font-rubik text-black-200 mt-1'>{user?.email ?? 'Signed in with Google'}</Text>
          </View>
        </View>

        <View className='flex flex-col mt-10'>
          <SettingsItem icon={icons.calendar} title='My Bookings' onPress={() => showComingSoon('My Bookings')} />
          <SettingsItem icon={icons.wallet} title='Payments' onPress={() => showComingSoon('Payments')} />
        </View>

        <View className='flex flex-col mt-5 border-t pt-5 border-primary-200'>
          {
            settings.slice(2).map((item , index) => (
              <SettingsItem
                key={index}
                icon={item.icon}
                title={item.title}
                onPress={() => showComingSoon(item.title)}
              />
            ))
          }
        </View>

        <View className='flex flex-col mt-5 border-t pt-5 border-primary-200'>
          <SettingsItem icon={icons.logout} title='Logout' textStyle='text-danger' showArrow={false} onPress={handleSignOut}/>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Profile

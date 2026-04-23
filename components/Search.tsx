import { View, Image, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import icons from '@/constants/icons'
import { useDebouncedCallback } from 'use-debounce'

const Search = () => {
    const router = useRouter()
    const params = useLocalSearchParams<{ query?: string }>()
    const currentQuery = typeof params.query === 'string' ? params.query : ''
    const [search, setSearch] = useState(currentQuery)
    const debouncedSearch = useDebouncedCallback((text: string) => {
      const nextQuery = text.trim()
      router.setParams({ query: nextQuery.length > 0 ? nextQuery : '' })
    }, 350)

    useEffect(() => {
      setSearch(currentQuery)
    }, [currentQuery])

    useEffect(() => {
      return () => {
        debouncedSearch.cancel()
      }
    }, [debouncedSearch])

    const handleSearch = (text: string) => {
        setSearch(text)
        debouncedSearch(text)
    }

    const showClearButton = useMemo(() => search.trim().length > 0, [search])

    const handleClear = () => {
      debouncedSearch.cancel()
      setSearch('')
      router.setParams({ query: '' })
    }

  return (
    <View className='mt-5 flex flex-row items-center justify-between w-full rounded-2xl border border-primary-100 bg-accent-100 px-4 py-4'>
      <View className='flex-1 flex flex-row items-center justify-start z-50'>
        <Image source={icons.search} className='size-5'/>
        <TextInput
        value={search}
        onChangeText={handleSearch}
        placeholder='Search Here'
        placeholderTextColor="#8C8E98"
        autoCapitalize='none'
        autoCorrect={false}
        returnKeyType='search'
        onSubmitEditing={() => debouncedSearch.flush()}
        className='ml-2 flex-1 text-sm font-rubik text-blue-100' 
        />
      </View>

      {showClearButton ? (
        <TouchableOpacity onPress={handleClear}>
          <Image source={icons.filter} className='size-5'/>
        </TouchableOpacity>
      ) : null}
    </View>
  )
}

export default Search

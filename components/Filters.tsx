import { Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { router, useLocalSearchParams } from 'expo-router'
import { categories } from '@/constants/data'

const Filters = () => {
    const params = useLocalSearchParams<{ filter?: string }>()
    const currentFilter = typeof params.filter === 'string' ? params.filter : 'All'
    const [selectedCatagory, setSelectedCatagory] = useState(currentFilter)

    useEffect(() => {
        setSelectedCatagory(currentFilter)
    }, [currentFilter])

    const handleCatagory = (catagory: string) => {
        if(selectedCatagory === catagory){
        setSelectedCatagory('All')
        router.setParams({filter: 'All'})
        return
        }
        setSelectedCatagory(catagory)
        router.setParams({filter: catagory})
    }
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className='mt-3 mb-2'>
            {categories.map((item) => (
                <TouchableOpacity
                    key={item.category}
                    onPress={() => handleCatagory(item.category)}
                    className={`flex flex-col items-start mr-4 px-4 py-2 rounded-full ${selectedCatagory === item.category ? 'bg-primary-300' : 'bg-primary-100 border-primary-200'}`}>
                    <Text className={`text-sm ${selectedCatagory === item.category ? 'text-white font-rubik-bold mt-0.5' : 'text-primary-300'}`}>{item.title}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    )
}

export default Filters

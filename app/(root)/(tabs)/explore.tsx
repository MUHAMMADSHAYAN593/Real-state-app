import Filters from "@/components/Filters";
import NoResult from "@/components/NoResult";
import Search from "@/components/Search";
import { Card, FeaturedCard } from "@/components/Card";
import icons from "@/constants/icons";
import images from "@/constants/images";
import { useGlobalContext } from "@/lib/global-provider";
import { getLatestProperties, getProperties } from "@/lib/properties";
import { useAsyncData } from "@/lib/useAsyncData";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function getStringParam(value: string | string[] | undefined, fallback = "") {
  if (typeof value === "string") {
    return value;
  }

  return fallback;
}

export default function Explore() {
  const router = useRouter();
  const params = useLocalSearchParams<{ filter?: string; query?: string }>();
  const filter = getStringParam(params.filter, "All");
  const query = getStringParam(params.query, "");
  const loadLatestProperties = useCallback(() => getLatestProperties(), []);

  const {
    data: latestProperties,
    loading: latestPropertiesLoading,
  } = useAsyncData({
    fn: loadLatestProperties,
  });

  const {
    data: properties,
    loading,
  } = useAsyncData({
    fn: getProperties,
    params: {
      filter,
      query,
      limit: 20,
    },
  });

  return (
    <SafeAreaView className="h-full bg-white">
      <FlatList
        data={properties ?? []}
        renderItem={({ item }) => (
          <Card
            property={item}
            onPress={() =>
              router.push({
                pathname: "/properties/[id]",
                params: { id: item.id },
              })
            }
          />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerClassName="gap-5 pb-32"
        columnWrapperClassName="gap-5 px-5"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator size="large" className="mt-8 text-primary-300" />
          ) : (
            <NoResult />
          )
        }
        ListHeaderComponent={
          <View className="px-5 pt-2">
            <View className="flex flex-row items-center justify-between mt-5">
              <TouchableOpacity className="flex flex-row bg-primary-200 rounded-full size-11 items-center justify-center" onPress={()=> router.back()}>
                <Image source={icons.backArrow} className="size-5"/>
              </TouchableOpacity>
              <Text className="text-base mr-2 text-center font-rubik-medium text-blue-300">Search Your Ideal Home</Text>
              <Image source={icons.bell} className="w-6 h-6"/>
            </View>
            <Search />
            <View className="mt-5">
              <Filters/>
              <Text className="text-xl font-rubik-bold text-black-300 mt-5">
              Found {properties?.length ?? 0} Properties
            </Text>
            </View>
          </View> 
        }
          
      />
    </SafeAreaView>
  );
}

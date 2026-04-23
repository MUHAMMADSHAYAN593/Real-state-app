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

export default function Index() {
  const { user } = useGlobalContext();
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
      limit: 10,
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
            <View className="flex flex-row items-center justify-between">
              <View className="flex flex-row items-center">
                <Image
                  source={user?.avatar ? { uri: user.avatar } : images.avatar}
                  className="size-12 rounded-full"
                />
                <View className="ml-2 flex flex-col items-start justify-center">
                  <Text className="text-xs font-rubik text-black-100">Good Morning</Text>
                  <Text className="text-base font-rubik-medium text-blue-300">
                    {user?.name ?? "Guest"}
                  </Text>
                </View>
              </View>
              <Image source={icons.bell} className="size-4" />
            </View>

            <Search />

            <View className="my-5">
              <View className="flex flex-row items-center justify-between">
                <Text className="text-xl font-rubik-bold text-blue-300">
                  Featured Listings
                </Text>
                <TouchableOpacity>
                  <Text className="text-base font-rubik-bold text-primary-300">
                    View All
                  </Text>
                </TouchableOpacity>
              </View>

              {latestPropertiesLoading ? (
                <ActivityIndicator size="large" className="mt-5 text-primary-300" />
              ) : !latestProperties || latestProperties.length === 0 ? (
                <NoResult />
              ) : (
                <FlatList
                  data={latestProperties}
                  renderItem={({ item }) => (
                    <FeaturedCard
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
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerClassName="mt-5 gap-5"
                />
              )}
            </View>

            <View className="flex flex-row items-center justify-between">
              <Text className="text-xl font-rubik-bold text-blue-300">
                Our Recommendations
              </Text>
              <TouchableOpacity>
                <Text className="text-base font-rubik-bold text-primary-300">
                  View All
                </Text>
              </TouchableOpacity>
            </View>

            <Filters />
          </View>
        }
      />
    </SafeAreaView>
  );
}

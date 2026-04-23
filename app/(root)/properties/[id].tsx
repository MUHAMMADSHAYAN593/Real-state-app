import icons from "@/constants/icons";
import images from "@/constants/images";
import { getPropertyById } from "@/lib/properties";
import { useAsyncData } from "@/lib/useAsyncData";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback } from "react";
import {
  ActivityIndicator,
  Image,
  ImageSourcePropType,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function getStringParam(value: string | string[] | undefined) {
  return typeof value === "string" ? value : "";
}

function formatPrice(price: number) {
  return `$${price.toLocaleString()}`;
}

function getFacilityIcon(facility: string): ImageSourcePropType {
  switch (facility) {
    case "Laundry":
      return icons.laundry;
    case "Car Parking":
      return icons.carPark;
    case "Sports Center":
      return icons.run;
    case "Cutlery":
      return icons.cutlery;
    case "Gym":
      return icons.dumbell;
    case "Swimming pool":
      return icons.swim;
    case "Wifi":
      return icons.wifi;
    case "Pet Center":
      return icons.dog;
    default:
      return icons.info;
  }
}

function OverviewItem({
  icon,
  label,
  value,
}: {
  icon: ImageSourcePropType;
  label: string;
  value: string;
}) {
  return (
    <View className="min-w-[88px] items-center rounded-2xl bg-primary-100 px-4 py-3">
      <Image source={icon} className="size-5" resizeMode="contain" />
      <Text className="mt-2 text-xs font-rubik text-black-200">{label}</Text>
      <Text className="mt-1 text-sm font-rubik-bold text-black-300">{value}</Text>
    </View>
  );
}

export default function Property() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const propertyId = getStringParam(params.id);
  const loadProperty = useCallback(
    (id?: string) => getPropertyById(id ?? propertyId),
    [propertyId]
  );

  const { data: property, loading } = useAsyncData({
    fn: loadProperty,
    params: propertyId,
    skip: !propertyId,
  });

  const propertyGallery = property?.gallery?.slice(0, 4) ?? [];
  const remainingGalleryCount =
    property && property.gallery.length > 4 ? property.gallery.length - 3 : 0;
  const firstReview = property?.reviews?.[0] ?? null;

  return (
    <SafeAreaView edges={["top"]} className="h-full bg-white">
      <View className="flex-1 bg-white">
        <ScrollView
          className="flex-1 bg-white"
          contentContainerClassName="pb-32"
          showsVerticalScrollIndicator={false}
        >
          <View className="relative">
            <Image
              source={property?.image ? { uri: property.image } : images.japan}
              className="h-80 w-full"
              resizeMode="cover"
            />

            <View className="absolute left-5 right-5 top-4 flex flex-row items-center justify-between">
              <TouchableOpacity
                className="size-11 items-center justify-center rounded-full bg-white"
                onPress={() => router.back()}
              >
                <Image source={icons.backArrow} className="size-5" resizeMode="contain" />
              </TouchableOpacity>

              <TouchableOpacity className="size-11 items-center justify-center rounded-full bg-white">
                <Image source={icons.heart} className="size-5" tintColor="black" resizeMode="contain" />
              </TouchableOpacity>
            </View>
          </View>

          {loading ? (
            <ActivityIndicator size="large" className="mt-10 text-primary-300" />
          ) : !property ? (
            <View className="px-5 py-10">
              <Text className="text-2xl font-rubik-bold text-black-300">
                Property not found
              </Text>
              <Text className="mt-2 text-base font-rubik text-black-200">
                We could not load this property right now.
              </Text>
            </View>
          ) : (
            <View className="-mt-6 rounded-t-[28px] bg-white px-5 pt-6">
              <View className="flex flex-row items-start justify-between">
                <View className="flex-1 pr-4">
                  <Text className="text-2xl font-rubik-bold text-black-300">
                    {property.name}
                  </Text>
                  <Text className="mt-2 text-sm font-rubik text-black-200">
                    {property.address}, {property.city}, {property.state}
                  </Text>
                </View>
                <View className="rounded-2xl bg-primary-300 px-3 py-2">
                  <Text className="text-sm font-rubik-bold text-white">
                    {property.rating.toFixed(1)}
                  </Text>
                </View>
              </View>

              <View className="mt-5 flex flex-row items-center justify-between rounded-2xl border border-primary-100 px-4 py-4">
                <View className="flex flex-row items-center">
                  <Image
                    source={{ uri: property.agent?.avatar ?? "https://via.placeholder.com/80" }}
                    className="size-12 rounded-full"
                  />
                  <View className="ml-3">
                    <Text className="text-xs font-rubik text-black-200">Agent</Text>
                    <Text className="text-base font-rubik-bold text-black-300">
                      {property.agent?.name ?? "Restate Agent"}
                    </Text>
                  </View>
                </View>
                <View className="flex flex-row gap-3">
                  <TouchableOpacity className="size-10 items-center justify-center rounded-full bg-primary-100">
                    <Image source={icons.chat} className="size-5" resizeMode="contain" />
                  </TouchableOpacity>
                  <TouchableOpacity className="size-10 items-center justify-center rounded-full bg-primary-100">
                    <Image source={icons.phone} className="size-5" resizeMode="contain" />
                  </TouchableOpacity>
                </View>
              </View>

              <View className="mt-8">
                <Text className="text-lg font-rubik-bold text-black-300">Overview</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerClassName="mt-4 gap-3"
                >
                  <OverviewItem icon={icons.bed} label="Beds" value={String(property.bedrooms)} />
                  <OverviewItem icon={icons.bath} label="Baths" value={String(property.bathrooms)} />
                  <OverviewItem icon={icons.area} label="Area" value={`${property.area} sqft`} />
                  <OverviewItem icon={icons.star} label="Rating" value={property.rating.toFixed(1)} />
                </ScrollView>
              </View>

              <View className="mt-8">
                <Text className="text-lg font-rubik-bold text-black-300">Facilities</Text>
                <View className="mt-4 flex flex-row flex-wrap gap-3">
                  {property.facilities.map((facility) => (
                    <View
                      key={facility}
                      className="w-[30%] min-w-[96px] items-center rounded-2xl bg-primary-100 px-3 py-4"
                    >
                      <Image
                        source={getFacilityIcon(facility)}
                        className="size-5"
                        resizeMode="contain"
                      />
                      <Text className="mt-2 text-center text-xs font-rubik-medium text-black-300">
                        {facility}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              <View className="mt-8">
                <View className="flex flex-row items-center justify-between">
                  <Text className="text-lg font-rubik-bold text-black-300">Gallery</Text>
                  {property.gallery.length > 0 ? (
                    <Text className="text-sm font-rubik-medium text-primary-300">
                      {property.gallery.length} Photos
                    </Text>
                  ) : null}
                </View>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerClassName="mt-4 gap-3"
                >
                  {propertyGallery.map((image, index) => {
                    const isLastVisible =
                      index === propertyGallery.length - 1 && remainingGalleryCount > 0;

                    return (
                      <View key={`${image}-${index}`} className="relative">
                        <Image
                          source={{ uri: image }}
                          className="h-24 w-24 rounded-2xl"
                          resizeMode="cover"
                        />
                        {isLastVisible ? (
                          <View className="absolute inset-0 items-center justify-center rounded-2xl bg-black/40">
                            <Text className="text-base font-rubik-bold text-white">
                              +{remainingGalleryCount}
                            </Text>
                          </View>
                        ) : null}
                      </View>
                    );
                  })}
                </ScrollView>
              </View>

              <View className="mt-8">
                <Text className="text-lg font-rubik-bold text-black-300">Location</Text>
                <View className="mt-4 overflow-hidden rounded-3xl">
                  <Image source={images.map} className="h-44 w-full" resizeMode="cover" />
                  <View className="absolute inset-x-0 bottom-0 bg-white/95 px-4 py-3">
                    <View className="flex flex-row items-center">
                      <Image source={icons.location} className="size-4" resizeMode="contain" />
                      <Text className="ml-2 flex-1 text-sm font-rubik text-black-200">
                        {property.address}, {property.city}, {property.state}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              <View className="mt-8">
                <View className="flex flex-row items-center justify-between">
                  <Text className="text-lg font-rubik-bold text-black-300">Reviews</Text>
                  <Text className="text-sm font-rubik-medium text-primary-300">
                    {property.reviews.length} Reviews
                  </Text>
                </View>

                {firstReview ? (
                  <View className="mt-4 rounded-3xl border border-primary-100 px-4 py-4">
                    <View className="flex flex-row items-center justify-between">
                      <View className="flex flex-row items-center">
                        <Image
                          source={{ uri: firstReview.avatar }}
                          className="size-12 rounded-full"
                        />
                        <View className="ml-3">
                          <Text className="text-base font-rubik-bold text-black-300">
                            {firstReview.name}
                          </Text>
                          <Text className="text-xs font-rubik text-black-200">
                            {firstReview.rating.toFixed(1)} rating
                          </Text>
                        </View>
                      </View>
                      <View className="flex flex-row items-center rounded-full bg-primary-100 px-3 py-1.5">
                        <Image source={icons.star} className="size-3.5" resizeMode="contain" />
                        <Text className="ml-1 text-xs font-rubik-bold text-primary-300">
                          {firstReview.rating.toFixed(1)}
                        </Text>
                      </View>
                    </View>
                    <Text className="mt-4 text-sm font-rubik leading-6 text-black-200">
                      {firstReview.review}
                    </Text>
                  </View>
                ) : (
                  <Text className="mt-4 text-sm font-rubik text-black-200">
                    No reviews available yet.
                  </Text>
                )}
              </View>
            </View>
          )}
        </ScrollView>

        {property ? (
          <View className="absolute inset-x-0 bottom-0 border-t border-primary-100 bg-white px-5 pb-6 pt-4">
            <View className="flex flex-row items-center justify-between">
              <View>
                <Text className="text-xs font-rubik text-black-200">Price</Text>
                <Text className="mt-1 text-2xl font-rubik-bold text-primary-300">
                  {formatPrice(property.price)}
                </Text>
              </View>
              <TouchableOpacity className="rounded-full bg-primary-300 px-8 py-4">
                <Text className="text-base font-rubik-bold text-white">Booking Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

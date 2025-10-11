import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import useFetch from "@/services/usefetch";
import { Link, router } from "expo-router";
import { FlatList, Image, ScrollView, Text, View } from "react-native";

export default function Index() {
const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() => fetchMovies({ query: "" }));

const onPress=()=>{
  return router.push("/search");
}

  return (
    <View className="bg-primary flex-1">
      <Image source={images.bg} className="absolute w-full z-0" />

      <ScrollView
        className="flex-1 px-5"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />
        <View className="mt-5 flex-1">
          <SearchBar placeholder="Search For Movies .." onPress={onPress} />
        </View>
        {/* <View className="h-96 bg-red-300 my-4" />
        <View className="h-96 bg-green-300 my-4" />
        <View className="h-96 bg-red-300 my-4" />
        <View className="h-96 bg-green-300 my-4" />
        <View className="h-96 bg-red-300 my-4" />
        <View className="h-96 bg-green-300 my-4" /> */}

             <>
              <Text className="text-lg text-white font-bold mt-5 mb-3">
                Latest Movies
              </Text>

              <FlatList
                data={movies}
                renderItem={({ item }) => <MovieCard {...item} />}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: "flex-start",
                  gap: 20,
                  paddingRight: 5,
                  marginBottom: 10,
                }}
                className="mt-2 pb-32"
                scrollEnabled={false}
              />
            </>
      </ScrollView>
    </View>
  );
}

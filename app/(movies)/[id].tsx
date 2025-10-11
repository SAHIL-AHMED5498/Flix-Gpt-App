import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";


export default function MovieDetails(){

    const {id}=useLocalSearchParams();


    return(
        <View className="flex-1 items-center justify-center">
            <Text>This is {id} page
            </Text>
        </View>
    )
}
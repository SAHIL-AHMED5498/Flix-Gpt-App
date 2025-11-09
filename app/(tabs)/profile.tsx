import { View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { icons } from "@/constants/icons";

const Profile = () => {
  const handleGoogleAuth = () => {
    
    console.log("Google Sign-In clicked");
  };

  return (
    <SafeAreaView className="bg-primary flex-1 px-10">
      <View className="flex-1  justify-center items-center gap-5">
        
        <Image source={icons.person} className="w-10 h-10" tintColor="#fff" />

        <TouchableOpacity
          onPress={handleGoogleAuth}
          className="flex-row items-center justify-center bg-blue-300 rounded-lg py-3 px-5 w-full"
        >
          <Image
            source={{
              uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFUTi1RsVDFSupmzDUJ5I3ZHBtwz043rbHQ&s",
            }}
            className="w-6 h-6 mr-3"
            resizeMode="contain"
          />
          <Text className="text-black font-semibold text-base">
            Sign In / Sign Up with Google
          </Text>
        </TouchableOpacity>

        
      </View>
    </SafeAreaView>
  );
};

export default Profile;

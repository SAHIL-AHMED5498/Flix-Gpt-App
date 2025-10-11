import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { Tabs } from "expo-router";
import { Image, ImageBackground, Text, View } from "react-native";

export default function Layout() {
  const renderIcon = (icon: any, focused: boolean,label:String) => (
    <View className="h-20 w-32 rounded  items-center justify-center  relative">
      {focused && (
        <ImageBackground
          source={images.highlight}

          className="absolute  inset-0 w-full h-full rounded-full"
          resizeMode="cover"
        />
      )}
      <View className="flex-row items-center justify-center gap-1 flex-nowrap ">
        <Image
        source={icon}
        style={{ tintColor:(focused)? 'black':"#AB8BFF" }} 
        className="w-7 h-7 "
         
        
      />
      {focused&&<Text className="text-sm text-slate-600">{label}</Text>}
      </View>
      
    </View>
  );

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,

       tabBarItemStyle:{
        width:"100%",
        height:"100%",
        justifyContent:"center",
        alignItems:"center",
        marginTop:5

       },
       tabBarStyle:{
        backgroundColor:"#0f0D23",
        borderRadius:50,
        marginHorizontal:20,
        marginBottom:28,
        height:52,
        position:"absolute",
        overflow:"hidden",
        borderWidth:0,
        
        

       }
      }}
      
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => renderIcon(icons.home, focused,"Home"),
        }}
      />
      <Tabs.Screen
        name="save"
        options={{
          tabBarIcon: ({ focused }) => renderIcon(icons.save, focused,"Save"),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => renderIcon(icons.search, focused,"Search"),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => renderIcon(icons.person, focused,"Profile"),
        }}
      />
    </Tabs>
  );
}

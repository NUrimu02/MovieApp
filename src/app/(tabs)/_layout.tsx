import { Tabs } from "expo-router";
import { Image, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { icons } from "../../../constants/icons";
import { images } from "../../../constants/images";

const TabIcon = ({ focused, icon }: any) => {
  return (
    <View
      className={`relative w-12 justify-center items-center rounded-xl overflow-hidden ${
        focused ? "h-10" : "h-12"
      }`}
    >
      {focused && (
        <Image
          source={images.highlight}
          className="absolute inset-0 size-full"
          resizeMode="cover"
        />
      )}
      <Image
        source={icon}
        tintColor={focused ? "#151312" : "#A8B5DB"}
        className="size-5"
      />
    </View>
  );
};

const Layout = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          flex: 1,
          height: 64,
          justifyContent: "center",
          alignItems: "center",
          transform: [{ translateY: 10 }],
        },
        tabBarStyle: {
          backgroundColor: "#111018",
          borderRadius: 0,
          margin: 0,
          paddingBottom: insets.bottom,
          height: 64 + insets.bottom,
          position: "absolute",
          overflow: "hidden",
          borderTopWidth: 1,
          borderTopColor: "#2A2738",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.home} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.search} />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.save} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.person} />
          ),
        }}
      />
    </Tabs>
  );
};

export default Layout;

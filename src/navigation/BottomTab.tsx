import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {View, Text, Image, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import Images from '../constants/Images';
import {moderateScale} from 'react-native-size-matters';
import Home from '../screen/Main/Home/Home';
import Post from '../screen/Main/ADDPost/Post';
import Chat from '../screen/Main/Chat/Chat';
import Profile from '../screen/Main/Profile/Profile';
import Map from '../screen/Main/Map/Map';

const Tab = createBottomTabNavigator();

const BottomTab = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarLabel: '',
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          height: moderateScale(70),
          borderTopLeftRadius: moderateScale(25),
          borderTopRightRadius: moderateScale(25),
          overflow: 'hidden',
        },
      }}>
      {TabsData.map((item, index) => (
        <Tab.Screen
          key={index}
          name={item.name}
          component={item.component}
          options={{
            tabBarIcon: ({focused}) => (
              <TabIcon
                focused={focused}
                img={item.icons[0]}
                activeImg={item.icons[1]}
              />
            ),
            tabBarBackground: () => <GradientBackground />,
          }}
        />
      ))}
    </Tab.Navigator>
  );
};

export default BottomTab;

const TabsData = [
  {name: 'Home', component: Home, icons: [Images.Home, Images.HomeFill]},
  {name: 'Map', component: Map, icons: [Images.Map, Images.MapFill]},
  {name: 'Post', component: Post, icons: [Images.Explore, Images.ExploreFill]},
  {name: 'Chat', component: Chat, icons: [Images.Message, Images.MessageFill]},
  {
    name: 'Profile',
    component: Profile,
    icons: [Images.Profile, Images.ProfileFill],
  },
];

const GradientBackground = () => (
  <LinearGradient
    colors={['#7D00FF', '#FF005C']}
    start={{x: 0, y: 0}}
    end={{x: 1, y: 0}}
    style={StyleSheet.absoluteFill}
  />
);

const TabIcon = ({focused, img, activeImg}: {focused: boolean; img: any; activeImg: any}) => {
  return (
    <View style={styles.iconContainer}>
      <Image
        source={focused ? activeImg : img}
        style={styles.icon}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: moderateScale(25),
  },
  icon: {
    width: moderateScale(26),
    height: moderateScale(26),
    tintColor: '#FFF',
  },
});

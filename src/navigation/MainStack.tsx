import {StyleSheet} from 'react-native';
import React from 'react';
import {
  CardStyleInterpolators,
  createStackNavigator,
} from '@react-navigation/stack';
import { ScreenTypes } from '../Models/Navigation/NavigationModels';
import { SettingsScreens } from './NavigationScreens';
import BottomTab from './BottomTab';
import Details from '../screen/Main/Details/Details';
import Setting from '../screen/Main/Setting/Setting';
import Editprofile from '../screen/Main/Editprofile/Editprofile';
import Mypost from '../screen/Main/MyPost/Mypost';
import Notification from '../screen/Main/Notification/Notification';
import CustomerService from '../screen/Main/CustomerService/CustomerService';
import GroupChatList from '../screen/Main/GroupChatList/GroupChatList';


type Props = {};

const Stack = createStackNavigator();

const MainStack = (props: Props) => {
  const Screens: ScreenTypes = [
    {
      name: 'BottomTab',
      title: 'BottomTab',
      Component: BottomTab,
    },
    
    {
      name: 'Details',
      title: 'Details',
      Component: Details,
    },
    {
      name: 'Setting',
      title: 'Setting',
      Component: Setting,
    },
    {
      name: 'Editprofile',
      title: 'Editprofile',
      Component: Editprofile,
    },
    {
      name: 'Mypost',
      title: 'Mypost',
      Component: Mypost,
    }, 
       {
      name: 'Notification',
      title: 'Notification',
      Component: Notification,
    },    
    {
      name: 'CustomerService',
      title: 'CustomerService',
      Component: CustomerService,
    },  

    {
      name: 'GroupChatList',
      title: 'GroupChatList',
      Component: GroupChatList,
    },  





    ...SettingsScreens,
  ];
  return (
    <>
      <Stack.Navigator
        initialRouteName={'BottomTab'}
        screenOptions={({navigation}) => ({
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
          headerTitleAlign: 'center',
          headerShown: false,
        })}>
        {Screens.map(screen => {
          return (
            <Stack.Screen
              key={screen.name}
              name={screen.name}
              component={screen.Component}
              options={({navigation}) => {
                return {
                  ...screen.options,
                };
              }}
            />
          );
        })}
      </Stack.Navigator>
    </>
  );
};

export default MainStack;

const styles = StyleSheet.create({});

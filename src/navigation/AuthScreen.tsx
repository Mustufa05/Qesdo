import {View, Text} from 'react-native';
import React from 'react';
import {
  CardStyleInterpolators,
  createStackNavigator,
} from '@react-navigation/stack';
import { ScreenTypes } from '../Models/Navigation/NavigationModels';
import Login from '../screen/Auth/Login/Login';
import Register from '../screen/Auth/Register/Register';
import ForgotPassword from '../screen/Auth/ForgotPassword/ForgotPassword';
import Completeprofile from '../screen/Auth/Completeprofile/Completeprofile';
import Sport from '../screen/Auth/Sport/Sport';
import Eating from '../screen/Auth/Eating/Eating';
import Games from '../screen/Auth/Games/Games';
import SpareTime from '../screen/Auth/SpareTime/SpareTime';
import Activities from '../screen/Auth/Activities/Activities';
import Spirituality from '../screen/Auth/Spirituality/Spirituality';
import WelcomeScreen from '../screen/Auth/WelcomeScreen/WelcomeScreen';


type Props = {};

const Stack = createStackNavigator();

const AuthScreen = (props: Props) => {
  const Screens: ScreenTypes = [
    {
      name: 'Login',
      title: 'Login',
      Component: Login,
      options: {headerShown: false},
    },
    {
      name: 'Register',
      title: 'Register',
      Component: Register,
      options: {headerShown: false},
    },
    {
      name: 'ForgotPassword',
      title: 'ForgotPassword',
      Component: ForgotPassword,
      options: {headerShown: false},
    },
    {
      name: 'Completeprofile',
      title: 'Completeprofile',
      Component: Completeprofile,
      options: {headerShown: false},
    },
    {
      name: 'Sport',
      title: 'Sport',
      Component: Sport,
      options: {headerShown: false},
    },
    {
      name: 'Eating',
      title: 'Eating',
      Component: Eating,
      options: {headerShown: false},
    },
    {
      name: 'Games',
      title: 'Games',
      Component: Games,
      options: {headerShown: false},
    },
    {
      name: 'SpareTime',
      title: 'SpareTime',
      Component: SpareTime,
      options: {headerShown: false},
    },
    {
      name: 'Activities',
      title: 'Activities',
      Component: Activities,
      options: {headerShown: false},
    },
    {
      name: 'Spirituality',
      title: 'Spirituality',
      Component: Spirituality,
      options: {headerShown: false},
    },
    {
      name: 'WelcomeScreen',
      title: 'WelcomeScreen',
      Component: WelcomeScreen,
      options: {headerShown: false},
    },

    
  ];
  return (
    <>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={({navigation}) => ({
          cardStyleInterpolator: CardStyleInterpolators.forFadeFromCenter,
          headerTitleAlign: 'center',
          headerShown: false,
          animation:"none"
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

export default AuthScreen;

import {StatusBar, StyleSheet} from 'react-native';
import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import AuthScreen from './AuthScreen';
import LoadingIndicator from '../comman/LoadingIndicator';
import MainStack from './MainStack';
import Splash from '../screen/Public/Splash';
import { useAppSelector } from '../hooks/reduxHooks';
import { userDataSelector } from '../Store/Data/Auth/AuthSlice';
import { navigationRef } from '../services/NavigationService';
// import LoadingIndicator from '../comman/LoadingIndicator';
// import Splash from '../screens/Public/Splash';
// import {navigationRef} from '../services/NavigationService';
// import {useAppSelector} from '../hooks/reduxHooks';
// import {userDataSelector} from '../Store/Data/Auth/AuthSlice';
// import MainStack from './MainStack';

type Props = {};

const RootNavigator = (props: Props) => {
  const {isAuthenticated} = useAppSelector(userDataSelector);
  const [isSplashComplete, setIsSplashComplete] = useState(false);

  useEffect(() => {
    const change_screen = setTimeout(() => {
      setIsSplashComplete(true);
    }, 3000);
    return () => clearTimeout(change_screen);
  }, []);
  return (
    <>
      {isSplashComplete ? (
        <>
          <LoadingIndicator
            onRef={(ref: any) => {
              if (ref) {
                LoadingIndicator.dialogInstance = ref;
              }
            }}
          />
          <NavigationContainer ref={navigationRef}>
            <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
            {isAuthenticated ? <MainStack /> : <AuthScreen />}
          </NavigationContainer>
        </>
      ) : (
        <Splash />
      )}
    </>
  );
};

export default RootNavigator;

const styles = StyleSheet.create({});

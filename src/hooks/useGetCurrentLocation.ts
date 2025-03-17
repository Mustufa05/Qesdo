import React, {useEffect, useState} from 'react';
import {Platform, PermissionsAndroid} from 'react-native';
import Geolocation, {GeoCoordinates} from 'react-native-geolocation-service';

export const useGetCurrentLocation = () => {
  const [location, setLocation] = useState<GeoCoordinates>();

  useEffect(() => {
    const requestLocationPermission = async () => {
      const isEnabled = await useEnableLocation();
      if (isEnabled) {
        fetchLocation();
      } else {
        // console.log('location denied');
      }
    };
    const fetchLocation = () => {
      Geolocation.getCurrentPosition(
        position => {
          setLocation(position.coords);
        },
        error => {
          // console.log('Error getting location:', error);
        },
        {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
      );
    };

    requestLocationPermission();
  }, []);

  return location;
};

export const useEnableLocation = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        return true;
      } else {
        // console.log('Location permission denied');
        return false;
      }
    } catch (error) {
      console.warn(error);
      return false;
    }
  } else {
    const grantIOS = await Geolocation.requestAuthorization('always');
    if (grantIOS == 'granted') {
      return true;
    } else {
      return false;
    }
  }
};

export const useIsLocEnabled = () => {
  const [isLocEnabled, setIsLocEnabled] = useState(false);
  Geolocation.getCurrentPosition(
    () => {},
    error => {
      // console.log(
      //   '🚀 ~ file: useGetCurrentLocation.ts:66',
      //   error.code,
      //   error.message,
      // );
      if (error.code == 1) {
        setIsLocEnabled(false);
      } else {
        setIsLocEnabled(true);
      }
    },
    {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
  );

  return isLocEnabled;
};

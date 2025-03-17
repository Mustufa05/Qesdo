import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React from 'react';
import Images from '../../../constants/Images';
import Header from '../../../components/Header';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../../constants/Fonts';

type Props = {};

const Map = (props: Props) => {
  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <Header title="Map" lastImage={Images.notification} />
      <ImageBackground source={Images.MapImg} style={{flex: 1}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: 'white',
            gap: 10,
            borderRadius: 15,
            marginHorizontal: moderateScale(15),
            paddingHorizontal: moderateScale(16),
            marginTop: moderateScale(15),
            elevation: 5,
          }}>
          <Image
            source={Images.search}
            style={{
              height: moderateScale(24),
              width: moderateScale(24),
              tintColor: '#000000',
            }}
          />
          <TextInput
            style={{
              flex: 1,
              fontFamily: Fonts.Regular,
              fontSize: 15,
              color: 'black',
            }}
            placeholderTextColor={'#969696'}
            placeholder="Search"
          />
        </View>
      </ImageBackground>
    </View>
  );
};

export default Map;

const styles = StyleSheet.create({});

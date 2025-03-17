import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Flex1 from '../Layout/Flex1';
import {BR, CIRCLE, medium, MT, PV, SQUARE, w} from '../../constants/Utils';
import {COLORS} from '../../constants/Colors';
import Images from '../../constants/Images';
import {moderateScale} from 'react-native-size-matters';
import Button from './Button';

type Props = {};

const UploadPic = (props: Props) => {
  return (
    <>
      <View style={{alignItems: 'center'}}>
        <Text style={medium(15, COLORS.text)}>Picture of Yourself*</Text>
        <Text style={medium(13, COLORS.detailText)}>required for seession</Text>
        <View
          style={[
            {
              borderWidth: 1,
              borderRadius: moderateScale(50),
              borderColor: COLORS.secondary,
              alignItems: 'center',
              justifyContent: 'center',
              padding: moderateScale(20),
              marginTop: moderateScale(14),
            },
          ]}>
          <Image
            source={Images.userDefault}
            style={SQUARE(60)}
            resizeMode="contain"
          />
        </View>
        <Button
          title="Upload"
          style={[w(186), MT(16), BR(15), PV(10)]}
          onPress={() => {}}
        />
      </View>
    </>
  );
};

export default UploadPic;

const styles = StyleSheet.create({});

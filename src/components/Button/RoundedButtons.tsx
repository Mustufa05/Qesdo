import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import {CIRCLE, SQUARE, WIDTH} from '../../constants/Utils';
import {F} from '../../constants/Fonts';

type Props = {
  image: ImageSourcePropType;
  bgColor: string;
  onPress: () => void;
};

const RoundedButtons = ({bgColor, image, onPress}: Props) => {
  return (
    <Pressable
      style={[
        {
          backgroundColor: bgColor,
          borderRadius: 100,
          padding: F(15),
          alignItems: 'center',
          justifyContent: 'center',
        },
        CIRCLE(80),
      ]}
      onPress={onPress}>
      <Image
        source={image}
        style={{...SQUARE(WIDTH * 0.09), tintColor: 'white'}}
      />
    </Pressable>
  );
};

export default RoundedButtons;

const styles = StyleSheet.create({});

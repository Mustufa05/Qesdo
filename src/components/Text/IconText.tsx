import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import FlexDirRow from '../Layout/FlexDirRow';
import Images from '../../constants/Images';
import {medium, MR, SQUARE} from '../../constants/Utils';
import {COLORS} from '../../constants/Colors';

type Props = {
  icon?: ImageSourcePropType;
  text: string;
  style?: ViewStyle;
};

const IconText = ({icon, text, style}: Props) => {
  return (
    <>
      <FlexDirRow style={style}>
        {icon && (
          <Image
            source={icon}
            style={[SQUARE(15), MR(5)]}
            resizeMode="contain"
            tintColor={COLORS.secondary}
          />
        )}
        <Text style={medium(12, COLORS.secondary)}>{text}</Text>
      </FlexDirRow>
    </>
  );
};

export default IconText;

const styles = StyleSheet.create({});

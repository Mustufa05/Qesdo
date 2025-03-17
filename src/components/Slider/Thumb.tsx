import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/Colors';
import LinearGradient from 'react-native-linear-gradient';

const THUMB_RADIUS_LOW = 10;
const THUMB_RADIUS_HIGH = 10;

type Thumb = {
  name?: string;
};

const Thumb: React.FC<Thumb> = ({ name }) => {
  return     <LinearGradient
        colors={['#E62F83', '#941EB9', '#7513CB']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
       style={name === 'high' ? styles.rootHigh : styles.rootLow} />;
};

const styles = StyleSheet.create({
  rootLow: {
    width: THUMB_RADIUS_HIGH * 2.,
    height: THUMB_RADIUS_HIGH * 2.,
    borderRadius: THUMB_RADIUS_LOW,
    backgroundColor: COLORS.gray,
    borderWidth: 2,
    borderColor: COLORS.primary,
    shadowColor: '#00000025',
    shadowOpacity: 4,
    shadowOffset: { width: 4, height: 0 },
    shadowRadius: 40,
    elevation: 25
  },
  rootHigh: {
    width: THUMB_RADIUS_HIGH * 2.,
    height: THUMB_RADIUS_HIGH * 2.,
    borderRadius: THUMB_RADIUS_HIGH,

  },
});

export default memo(Thumb);

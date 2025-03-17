import React, {memo} from 'react';
import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../constants/Colors';
import LinearGradient from 'react-native-linear-gradient';
const RailSelected = () => {
  return (
    <LinearGradient
      colors={['#E62F83', '#941EB9', '#7513CB']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      style={styles.root}
    />
  );
};

export default memo(RailSelected);

const styles = StyleSheet.create({
  root: {
    height: 3,
    borderRadius: 2,
  },
});

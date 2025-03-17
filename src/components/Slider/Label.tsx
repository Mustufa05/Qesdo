import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/Colors';

type LabelProps = {
  text: number;
};

const Label: React.FC<LabelProps> = ({ text }) => {
  return (
    <View style={styles.root}>
      {/* <Text style={styles.text}>{text}</Text> */}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    padding: 8,
    backgroundColor: COLORS.lightText,
    borderRadius: 4,
    elevation: 10,
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: {
      height: 5,
      width: 0,
    },
  },
  text: {
    fontSize: 16,
    color: '#fff',
  },
});

export default memo(Label);

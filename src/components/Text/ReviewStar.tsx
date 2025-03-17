import {StyleSheet, Text, View, Image} from 'react-native';
import React from 'react';
import FlexDirRow from '../Layout/FlexDirRow';
import Images from '../../constants/Images';
import {MH, ML, MV, semiBold, SQUARE} from '../../constants/Utils';

type Props = {};

const ReviewStar = (props: Props) => {
  return (
    <>
      <FlexDirRow>
        {[1, 2, 3, 4, 5].map((item, index) => {
          return (
            <View key={index} style={MH(2)}>
              <Image source={Images.rateStar} style={[SQUARE(12)]} />
            </View>
          );
        })}
        <Text style={[semiBold(13), ML(4)]}>4.0</Text>
      </FlexDirRow>
    </>
  );
};

export default ReviewStar;
const styles = StyleSheet.create({});

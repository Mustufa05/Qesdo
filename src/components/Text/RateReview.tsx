import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import FlexDirRow from '../Layout/FlexDirRow';
import Images from '../../constants/Images';
import {medium, ML, MT, semiBold, SQUARE} from '../../constants/Utils';

type Props = {
  rating: number;
  totalRating: number;
  // item?: {
  //   rating:number
  // }
};

const RateReview = ({rating, totalRating}: Props) => {
  return (
    <>
      <FlexDirRow
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          alignContent: 'center',
        }}>
        <Image source={Images.rateStar} style={SQUARE(16)} />
        <Text style={[semiBold(13), ML(5), MT(3)]}>
          {rating || 0}
          <Text style={medium(11)}>{`(${totalRating || 0})`}</Text>
        </Text>
      </FlexDirRow>
    </>
  );
};

export default RateReview;

const styles = StyleSheet.create({});

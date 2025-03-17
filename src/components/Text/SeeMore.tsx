import {StyleSheet, Text, TextStyle} from 'react-native';
import React from 'react';
import {medium} from '../../constants/Utils';
import {COLORS} from '../../constants/Colors';

type Props = {
  desc: string;
  seeMoreText?: string;
  descStyle?: TextStyle | TextStyle[];
  seeMoreStyle?: TextStyle | TextStyle[];
  seeLessText?: string;
};

const SeeMore = ({
  desc,
  seeMoreText = 'See more',
  seeLessText = 'See less',
  descStyle,
  seeMoreStyle,
}: Props) => {
  const [showMore, setShowMore] = React.useState(false);
  return (
    <>
      <Text style={[medium(14), descStyle]}>
        {desc?.length > 100 && !showMore ? desc?.slice(0, 100) : desc}
        {desc?.length > 100 ? (
          <Text
            style={[{color: COLORS.secondary}, seeMoreStyle]}
            onPress={() => setShowMore(!showMore)}>
            {' '}
            {showMore ? seeLessText : seeMoreText}
          </Text>
        ) : (
          <></>
        )}
      </Text>
    </>
  );
};

export default SeeMore;

const styles = StyleSheet.create({});

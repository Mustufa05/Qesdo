import React, {Dispatch, SetStateAction, useCallback, useState} from 'react';
import {Text, View} from 'react-native';
import Slider from 'rn-range-slider';
import {StyleSheet} from 'react-native';
import {gestureHandlerRootHOC} from 'react-native-gesture-handler';
import {Fonts} from '../../constants/Fonts';
import {COLORS} from '../../constants/Colors';
import Thumb from './Thumb';
import Rail from './Rail';
import RailSelected from './RailSelected';
import Label from './Label';
import Notch from './Notch';
import {moderateScale} from 'react-native-size-matters';

type prop = {
  minRange: number;
  setMinRange: Dispatch<SetStateAction<number>>;
  maxRange: number;
  setMaxRange: Dispatch<SetStateAction<number>>;
};

const MySlider = ({maxRange, minRange, setMaxRange, setMinRange}: prop) => {
  const renderThumb = useCallback((name: string) => <Thumb name={name} />, []);
  const renderRail = useCallback(() => <Rail />, []);
  const renderRailSelected = useCallback(() => <RailSelected />, []);
  const renderLabel = useCallback(
    (value: number) => <Label text={value} />,
    [],
  );
  const renderNotch = useCallback(() => <Notch />, []);
  const handleValueChange = useCallback((low: number, high: number) => {
    setMinRange(low);
    setMaxRange(high);
  }, [setMinRange, setMaxRange]);


  return (
    <View
      style={{
        width: '100%',
        alignSelf: 'center',
        paddingHorizontal: moderateScale(20),
        marginTop:moderateScale(30)
      }}>
      <Slider
        min={1}
        max={100}
        step={1}
        low={minRange}  
        high={maxRange} 
        renderThumb={renderThumb}
        renderRail={renderRail}
        renderRailSelected={renderRailSelected}
        // renderLabel={renderLabel}
        // renderNotch={renderNotch}
        onValueChanged={handleValueChange}
      />
      {/* <FlexDirRow justContent="space-between" style={{marginVertical: 10}}>
          <View style={{alignItems: 'center', gap: 3}}>
            <Text style={[Styles.detailText, F_SIZE(10)]}>Minimum Price</Text>
            <Text style={[Styles.cardText, F_SIZE(14)]}>${minRange}</Text>
          </View>
          <View style={{alignItems: 'center', gap: 3}}>
            <Text style={[Styles.detailText, F_SIZE(10)]}>Maximum Price</Text>
            <Text style={[Styles.cardText, F_SIZE(14)]}>${maxRange}</Text>
          </View>
        </FlexDirRow> */}
    </View>
  );
};

const styles = StyleSheet.create({
  subHeading: {
    fontFamily: Fonts.SemiBold,
    fontSize: 15,
    paddingHorizontal: 10,
    color: COLORS.black,
  },
});

export default MySlider;

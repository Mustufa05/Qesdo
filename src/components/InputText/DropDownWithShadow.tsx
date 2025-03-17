import {Image, Platform, StyleSheet, Text, View, ViewStyle} from 'react-native';
import React, {Dispatch, SetStateAction, useMemo} from 'react';
import {
  Box,
  BoxShadow,
  Canvas,
  rect,
  rrect,
  vec,
} from '@shopify/react-native-skia';
import {moderateScale, moderateVerticalScale} from 'react-native-size-matters';
import {F, Fonts} from '../../constants/Fonts';
import {Dropdown} from 'react-native-element-dropdown';
import Images from '../../constants/Images';
import {medium, ML, MR, PH, PV, SQUARE} from '../../constants/Utils';
import {DropdownProps} from 'react-native-element-dropdown/lib/typescript/components/Dropdown/model';

interface Props
  extends Omit<DropdownProps<any>, 'labelField' | 'valueField' | 'onChange'> {
  label?: string;
  dvalue?: any;
  setDvalue: Dispatch<SetStateAction<string>>;
  containerH?: number;
  containerW?: number;
  cornerR?: number;
  rightIconColor?: string;
  dropDownContStyle?: ViewStyle;
}

const DropDownWithShadow = ({
  containerH,
  containerW,
  cornerR,
  dvalue,
  setDvalue,
  style,
  dropDownContStyle,
  rightIconColor,
  ...props
}: Props) => {
  const containerWidth = moderateVerticalScale(containerW || 295);
  const containerHeight = moderateScale(containerH || 43);
  const cornerRadius = cornerR ? moderateScale(cornerR) : moderateScale(10);
  const rct = useMemo(() => {
    const c = vec(containerWidth / 2, containerHeight / 2);
    return rrect(
      rect(
        c.x - containerWidth / 2,
        c.y - containerHeight / 2,
        containerWidth,
        containerHeight,
      ),
      cornerRadius,
      cornerRadius,
    );
  }, [containerWidth, containerHeight]);
  return (
    <>
      <View style={[style]}>
        <Canvas
          style={{
            height: containerHeight,
            width: containerWidth,
          }}>
          <Box box={rct} color="#FBFBFB">
            <BoxShadow
              dx={2}
              dy={2}
              blur={1}
              color="rgba(0, 0, 0, 0.1)"
              inner
            />
          </Box>
        </Canvas>
        <View
          style={{
            position: 'absolute',
            flexDirection: 'row',
            width: containerWidth,
            height: containerHeight,
            padding: moderateScale(9),
            ...dropDownContStyle,
          }}>
          <Dropdown
            labelField={'label'}
            valueField={'value'}
            itemContainerStyle={{}}
            flatListProps={{bounces: false}}
            renderItem={({label, value}) => {
              return (
                <>
                  <View style={[PH(10), PV(5)]}>
                    <Text style={[medium(13), {textAlign: 'center'}]}>
                      {label}
                    </Text>
                  </View>
                </>
              );
            }}
            itemTextStyle={[medium(13)]}
            placeholderStyle={medium(13)}
            showsVerticalScrollIndicator={false}
            renderRightIcon={() => {
              return (
                <Image
                  source={Images.arrow_drop_down}
                  style={[SQUARE(23)]}
                  resizeMode="contain"
                  tintColor={rightIconColor && rightIconColor}
                />
              );
            }}
            selectedTextStyle={medium(13)}
            onChange={item => setDvalue(item.value)}
            style={[{height: '100%', width: '100%'}, medium(13)]}
            value={dvalue}
            {...props}
          />
        </View>
      </View>
    </>
  );
};

export default React.memo(DropDownWithShadow);

const styles = StyleSheet.create({
  textInputStyle: {
    fontFamily: Fonts.Regular,
    flex: 1,
    color: 'black',
    paddingVertical:
      Platform.OS == 'android' ? moderateScale(10) : moderateScale(13),
    fontSize: F(13),
    includeFontPadding: false,
  },
});

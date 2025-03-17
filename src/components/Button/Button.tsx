import React from 'react';
import {
  Pressable,
  PressableProps,
  Text,
  TextStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFormik } from 'formik';
import { moderateScale, moderateVerticalScale } from 'react-native-size-matters';
import { F, Fonts } from '../../constants/Fonts';
import FlexDirRow from '../Layout/FlexDirRow';

interface Props extends PressableProps {
  title: string;
  titleStyle?: TextStyle | TextStyle[];
  onPress: () => void;
  formik?: ReturnType<typeof useFormik<any>>;
  premium?: boolean;
  leftContainer?: React.ReactNode;
}

const Button = ({
  title,
  titleStyle,
  formik,
  leftContainer,
  ...props
}: Props) => {
  return (
    <Pressable
      {...props}
      disabled={props.disabled ? props.disabled : formik && !formik.isValid}>
      <LinearGradient
        colors={["#E62F83",'#941EB9', '#7513CB']} 
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          {
            padding: moderateScale(13),
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: moderateScale(6),
            marginTop: moderateVerticalScale(5),
            marginBottom: moderateVerticalScale(10),
            opacity: props.disabled ? 0.6 : 1, 
          },
          props.style as any,
        ]}>
        <FlexDirRow>
          {leftContainer && leftContainer}
          <Text
            allowFontScaling={false}
            style={[
              {
                fontSize: F(15),
                color: 'white',
                fontFamily: Fonts.Bold,
              },
              titleStyle,
            ]}>
            {title}
          </Text>
        </FlexDirRow>
      </LinearGradient>
    </Pressable>
  );
};

export default React.memo(Button);

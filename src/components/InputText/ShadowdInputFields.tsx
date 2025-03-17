import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  KeyboardTypeOptions,
  ImageSourcePropType,
  Image,
  TextInputProps,
  ViewStyle,
  ImageStyle,
  Platform,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { FormikErrors, FormikTouched, useFormik } from 'formik';
import YupError from '../Text/YupError';
import Images from '../../constants/Images';
import { moderateScale } from 'react-native-size-matters';
import { moderateVerticalScale } from 'react-native-size-matters';
import {
  Canvas,
  Box,
  BoxShadow,
  rrect,
  rect,
  vec,
} from '@shopify/react-native-skia';
import { F, Fonts } from '../../constants/Fonts';

export interface InputFieldsProps {
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onBlur?: (e?: any) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  lImg?: ImageSourcePropType;
  rText?: string;
  onrPress?: () => void;
  rImg?: ImageSourcePropType;
  TextInputProps?: TextInputProps;
  lImageStyle?: ImageStyle;
  formik?: ReturnType<typeof useFormik<any>>;
  name?: string;
  error?: string;
  style?: ViewStyle;
  containerStyle?: ViewStyle;
  onRImgPress?: () => void;
  cornerR?: number;
  containerW?: number;
  containerH?: number;
  inputContStyle?: ViewStyle;
  onRightPress?: () => void;
  marginTop?:number
}

const ShadowdInputFields: React.FC<InputFieldsProps> = ({
  placeholder,
  onChangeText,
  value,
  onBlur,
  secureTextEntry,
  keyboardType,
  lImg,
  rText,
  onrPress,
  rImg,
  TextInputProps,
  lImageStyle,
  formik,
  name,
  error,
  style,
  containerH,
  containerW,
  cornerR,
  inputContStyle,
  onRImgPress,
  onRightPress,
  marginTop=15
}) => {
  const containerWidth = moderateVerticalScale(containerW || 295);
  const containerHeight = moderateScale(containerH || 43);
  const cornerRadius = moderateScale(cornerR || 25);

  let isTouched: FormikTouched<any> | undefined;
  let Err: FormikErrors<any> | undefined;

  if (formik && name) {
    const { values, handleBlur, handleChange, touched, errors } = formik;
    const formikName = name;
    value = values[formikName];
    onChangeText = handleChange(formikName);
    onBlur = handleBlur(formikName);
    isTouched = touched;
    Err = errors;
  }
  const isInputError = isTouched?.[name ?? ''] && Err?.[name ?? ''];
  const withoutStyleProps = { ...TextInputProps };
  delete withoutStyleProps.style;
  const [isSecure, setIsSecure] = useState<boolean>(rImg == Images.eye);
  const [rigthImg, setRigthImg] = useState(rImg);
  if (rImg == Images.eye || rImg == Images.eye) {
    onRImgPress = () => {
      setRigthImg(isSecure ? Images.eye : Images.eye);
      setIsSecure(!isSecure);
    };
  }
  const SCREE_WIDTH = Dimensions.get("window").width
  let percent = (8 / 100) * Dimensions.get('window').width
  const rct = useMemo(() => {
    const c = vec(containerWidth / 2, containerHeight / 2);
    return rrect(
      rect(
        c.x - containerWidth / 2,
        c.y - containerHeight / 2,
        SCREE_WIDTH - percent,
        containerHeight,
      ),
      cornerRadius,
      cornerRadius,
    );
  }, [containerWidth, containerHeight]);

  return (
    <View
      style={[
        {
          // marginHorizontal: moderateScale(15),
          marginVertical: moderateVerticalScale(marginTop),
          width: "100%"
        },
        style,
      ]}>
      <Canvas
        style={{
          height: containerHeight,
          width: "100%",
        }}>
        <Box box={rct} color="#fff">
          <BoxShadow dx={2} dy={2} blur={1} color="rgba(0, 0, 0, 0.1)" inner />
        </Box>
      </Canvas>
      <View
        style={{
          position: 'absolute',
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: moderateScale(15),
          width: "100%",
          height: containerHeight,
          ...inputContStyle,
          // borderWidth:1,
        }}>
        {lImg && (
          <Image
            source={lImg}
            resizeMode={'cover'}
            style={{
              width: moderateScale(18),
              height: moderateScale(18),
              marginRight: moderateScale(10),
              marginLeft: moderateScale(5),
              tintColor: 'black',
              ...lImageStyle,
            }}
          />
        )}
        <TextInput
          placeholder={placeholder}
          value={value}
          onBlur={onBlur}
          secureTextEntry={isSecure != undefined ? isSecure : secureTextEntry}
          keyboardType={keyboardType}
          onChangeText={onChangeText}
          placeholderTextColor={'#888'}
          autoCapitalize="none"
          caretHidden={false}
          style={[
            styles.textInputStyle,
            TextInputProps?.style,
            { height: '100%' },
          ]}
          {...withoutStyleProps}
        />
        {rImg && (
          <TouchableOpacity onPress={onRightPress} activeOpacity={.9}>
            <Image
              source={rImg}
              resizeMode={'cover'}
              style={{
                width: moderateScale(34),
                height: moderateScale(34),
                // marginRight: moderateScale(0),
                marginLeft: moderateScale(5),
                // tintColor: 'black',
                ...lImageStyle,
              }}
            />
          </TouchableOpacity>
        )}
      </View>
      {isInputError && (
        <>
          <YupError err={Err?.[name ?? '']?.toString()} />
        </>
      )}
      {error && (
        <>
          <YupError err={error} />
        </>
      )}
    </View>
  );
};

export default ShadowdInputFields;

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

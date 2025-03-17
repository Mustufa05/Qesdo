import React, {useMemo, useState} from 'react';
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
  Text,
} from 'react-native';
import {FormikErrors, FormikTouched, useFormik} from 'formik';
import YupError from '../Text/YupError';
import Images from '../../constants/Images';
import {moderateScale} from 'react-native-size-matters';
import {moderateVerticalScale} from 'react-native-size-matters';
import {
  Canvas,
  Box,
  BoxShadow,
  rrect,
  rect,
  vec,
} from '@shopify/react-native-skia';
import {F, Fonts} from '../../constants/Fonts';
import {medium} from '../../constants/Utils';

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
  rImageStyle?: ImageStyle;
  formik?: ReturnType<typeof useFormik<any>>;
  name?: string;
  error?: string;
  style?: ViewStyle | ViewStyle[];
  containerStyle?: ViewStyle;
  onRImgPress?: () => void;
  cornerR?: number;
  containerW?: number;
  containerH?: number;
  label?: string;
  inputContStyle?: ViewStyle;
  labelContStyle?: ViewStyle;
}

const ShadowdInputFields2: React.FC<InputFieldsProps> = ({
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
  label,
  onRImgPress,
  labelContStyle,
  rImageStyle,
}) => {
  const containerWidth = moderateVerticalScale(containerW || 295);
  const containerHeight = moderateScale(containerH || 43);
  const cornerRadius = cornerR ? moderateScale(cornerR) : moderateScale(10);

  let isTouched: FormikTouched<any> | undefined;
  let Err: FormikErrors<any> | undefined;

  if (formik && name) {
    const {values, handleBlur, handleChange, touched, errors} = formik;
    const formikName = name;
    value = values[formikName];
    onChangeText = handleChange(formikName);
    onBlur = handleBlur(formikName);
    isTouched = touched;
    Err = errors;
  }
  const isInputError = isTouched?.[name ?? ''] && Err?.[name ?? ''];
  const withoutStyleProps = {...TextInputProps};
  delete withoutStyleProps.style;
  const [isSecure, setIsSecure] = useState<boolean>(rImg == Images.eye);
  const [rigthImg, setRigthImg] = useState(rImg);
  if (rImg == Images.eye || rImg == Images.eye) {
    onRImgPress = () => {
      setRigthImg(isSecure ? Images.eye : Images.eye);
      setIsSecure(!isSecure);
    };
  }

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
      {label && (
        <View
          style={{
            alignSelf: 'flex-start',
            marginLeft: moderateScale(17),
            marginTop: moderateScale(13),
            ...labelContStyle,
          }}>
          <Text style={[medium(13)]}>{label}</Text>
        </View>
      )}
      <View
        style={[
          {
            marginHorizontal: moderateScale(15),
            marginVertical: moderateVerticalScale(10),
          },
          style,
        ]}>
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
            alignItems: 'center',
            paddingHorizontal: moderateScale(15),
            width: containerWidth,
            height: containerHeight,
            ...inputContStyle,
          }}>
          {lImg && (
            <Image
              source={lImg}
              resizeMode={'contain'}
              style={{
                width: moderateScale(15),
                height: moderateScale(15),
                marginRight: moderateScale(10),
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
              {height: '100%'},
            ]}
            {...withoutStyleProps}
          />
          {rImg && (
            <Image
              source={rImg}
              resizeMode={'contain'}
              style={{
                width: moderateScale(15),
                height: moderateScale(15),
                marginRight: moderateScale(10),
                tintColor: 'black',
                ...rImageStyle,
              }}
            />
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
    </>
  );
};

export default ShadowdInputFields2;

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

import {
  StyleSheet,
  Text,
  TextInput,
  View,
  KeyboardTypeOptions,
  ImageSourcePropType,
  Image,
  TouchableOpacity,
  TextInputProps,
  ViewStyle,
  Pressable,
  ImageStyle,
  Platform,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {FormikErrors, FormikTouched, useFormik} from 'formik';
import YupError from '../Text/YupError';
import Images from '../../constants/Images';
import {moderateScale} from 'react-native-size-matters';
import {moderateVerticalScale} from 'react-native-size-matters';
import {DEVICE_TYPE, medium} from '../../constants/Utils';
import {COLORS} from '../../constants/Colors';
import {F, Fonts} from '../../constants/Fonts';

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
  rigthImgStyle?:ImageStyle;
  formik?: ReturnType<typeof useFormik<any>>;
  name?: string;
  error?: string;
  style?: ViewStyle;
  containerStyle?: ViewStyle;
  onRImgPress?: () => void;
  label?: string;
  isRequiredLabel?: boolean;
  inputType?: 'light' | 'dark';
}

const InputFields: React.FC<InputFieldsProps> = ({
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
  inputType,
  containerStyle,
  onRImgPress,
  isRequiredLabel,
  label,
  rigthImgStyle,
}) => {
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
  const [isSecure, setIsSecure] = useState<boolean>(rImg == Images.eye_close);
  const [rigthImg, setRigthImg] = useState(rImg);
  if (rImg == Images.eye || rImg == Images.eye_close) {
    onRImgPress = () => {
      setRigthImg(isSecure ? Images.eye : Images.eye_close);
      setIsSecure(!isSecure);
    };
  }

  return (
    <>
      {label && (
        <View
          style={[
            {
              marginHorizontal: moderateScale(15),
              marginVertical: moderateScale(2),
              marginTop: moderateScale(20),
            },
          ]}>
          <Text
            style={[
              medium(14),
              {
                minWidth: moderateScale(150),
              },
            ]}>
            {label}
            {isRequiredLabel && (
              <Text
                style={{
                  color: COLORS.secondary,
                }}>
                *
              </Text>
            )}
          </Text>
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
        <View
          style={[
            {
              paddingHorizontal: moderateScale(10),
              flexDirection: 'row',
              backgroundColor: '#FFFFFF',
              borderWidth:1,
              borderColor:"#D9D9D9"
            },
            containerStyle,
          ]}>
          {lImg && (
            <Image
              source={lImg}
              resizeMode={'contain'}
              style={{
                width: moderateScale(28),
                height: moderateScale(27),
                marginRight: moderateScale(10),
                marginLeft: moderateScale(5),
                tintColor: inputType == 'light' ? COLORS.inputtext : 'black',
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
            placeholderTextColor={
              inputType == 'light' ? COLORS.black : COLORS.inputtext
            }
            autoCapitalize="none"
            caretHidden={false}
            {...(keyboardType == 'email-address' && {
              textContentType: 'emailAddress',
              autoComplete: 'email',
            })}
            style={[styles.textInputStyle, TextInputProps?.style]}
            {...withoutStyleProps}
          />

          {rText && (
            <TouchableOpacity onPress={onrPress}>
              <Text
                style={{
                  color: COLORS.primary,
                  fontSize: F(15),
                  fontFamily: Fonts.Bold,
                }}>
                {rText}
              </Text>
            </TouchableOpacity>
          )}

          {rigthImg && (
            <Pressable onPress={onRImgPress}>
              <Image
                source={rigthImg}
                style={{
                  width: moderateScale(28),
                  height: moderateScale(27),
                  ...rigthImgStyle
                  // tintColor: '',
                }}
                resizeMode="contain"
              />
            </Pressable>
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

export default InputFields;

const styles = StyleSheet.create({
  textInputStyle: {
    fontFamily: Fonts.Regular,
    flex: 1,
    color: 'black',
    paddingVertical:
      Platform.OS == 'android' ? moderateScale(10) : moderateScale(13),
    // padding: 0,
    fontSize: F(15),
    includeFontPadding: false,
  },
});

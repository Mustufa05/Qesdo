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
  LayoutAnimation,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {FormikErrors, FormikTouched, useFormik} from 'formik';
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
  formik?: ReturnType<typeof useFormik<any>>;
  name?: string;
  error?: string;
  style?: ViewStyle;
  containerStyle?: ViewStyle;
  onRImgPress?: () => void;
}

const LabeledInput: React.FC<InputFieldsProps> = ({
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
  containerStyle,
  onRImgPress,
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
  const [isSecure, setIsSecure] = useState<boolean>(rImg == Images.eye);
  const [rigthImg, setRigthImg] = useState(rImg);
  if (rImg == Images.eye || rImg == Images.eye) {
    onRImgPress = () => {
      setRigthImg(isSecure ? Images.eye : Images.eye);
      setIsSecure(!isSecure);
    };
  }
  useEffect(() => {
    if (value && value?.length > 0) {
      LayoutAnimation.Presets.spring;
    }
  }, [value]);

  return (
    <View
      style={[
        {
          marginVertical: moderateVerticalScale(10),
        },
        style,
      ]}>
      <View
        style={[
          {
            paddingHorizontal: moderateScale(10),
            borderRadius: moderateScale(4),
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: isInputError || error ? 2 : 1,
            borderColor: isInputError || error ? COLORS.Warning : '#BFBFBF',
          },
          containerStyle,
        ]}>
        {value && value?.length > 0 && (
          <>
            <View
              style={{
                position: 'absolute',
                top: moderateScale(-9),
                backgroundColor: 'white',
                paddingHorizontal: moderateScale(3),
                left: moderateScale(12),
              }}>
              <Text style={medium(13, COLORS.secondary)}>{placeholder}</Text>
            </View>
          </>
        )}
        {lImg && (
          <Image
            source={lImg}
            resizeMode={'contain'}
            style={{
              width: moderateScale(15),
              height: moderateScale(15),
              marginRight: moderateScale(10),
              marginLeft: moderateScale(5),
              tintColor: COLORS.secondary,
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
          placeholderTextColor={'#262626'}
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
              style={[
                medium(12, COLORS.secondary),
                {textDecorationLine: 'underline'},
              ]}>
              {rText}
            </Text>
          </TouchableOpacity>
        )}

        {rigthImg && (
          <Pressable onPress={onRImgPress}>
            <Image
              source={rigthImg}
              style={{
                width: moderateScale(16),
                height: moderateScale(16),
                // tintColor: '',
              }}
              resizeMode="contain"
            />
          </Pressable>
        )}
      </View>
      {/* {isInputError && (
        <>
          <YupError err={Err?.[name ?? '']?.toString()} />
        </>
      )}
      {error && (
        <>
          <YupError err={error} />
        </>
      )} */}
    </View>
  );
};

export default LabeledInput;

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

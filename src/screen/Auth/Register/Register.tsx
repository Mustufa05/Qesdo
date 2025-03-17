import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Images from '../../../constants/Images';
import {moderateScale} from 'react-native-size-matters';
import {
  bold,
  isDevMode,
  MB,
  medium,
  ML,
  MT,
  regular,
} from '../../../constants/Utils';
import {COLORS} from '../../../constants/Colors';
import {loginSchema, registerSchema} from '../../../Utils/schema/Auth.schema';
import {gblobalStyle} from '../../../constants/Global';
import {useFormik} from 'formik';
import FlexDirRow from '../../../components/Layout/FlexDirRow';
import InputFields from '../../../components/InputText/InputFields';
import Button from '../../../components/Button/Button';
import { navigate } from '../../../services/NavigationService';

type Props = {};

const Register = (props: Props) => {
  const [isChecked, setIsChecked] = useState(false);

  const initialValues = {
    email: isDevMode ? 'arabmustufa007@gmail.com' : '',
    password: isDevMode ? '123456' : '',
    ConfirmPassword: isDevMode ? '123456' : '',
  };

  const formik = useFormik({
    initialValues,
    onSubmit: values => {
      console.log('first');
      // authController.login(values);
    },
    validationSchema: registerSchema,
  });

  return (
    <ImageBackground source={Images.BGIMage} style={{flex: 1}}>
      <ScrollView>
        <Image source={Images.MainLogo} style={styles.mainlogo} />
        <Text
          style={[
            bold(26),
            MT(10),
            {color: COLORS.black},
            {alignSelf: 'center'},
          ]}>
          Register to Chill Now
        </Text>
        <InputFields
          placeholder="Email"
          {...{formik}}
          name="email"
          lImg={Images.email}
          containerStyle={gblobalStyle.inputContainer}
          lImageStyle={gblobalStyle.imgLock}
          rigthImgStyle={gblobalStyle.rImge}
        />
        <InputFields
          placeholder="Password"
          lImg={Images.Password}
          {...{formik}}
          rImg={Images.eye}
          name="password"
          containerStyle={{
            ...gblobalStyle.inputContainer,
            marginTop: moderateScale(0),
          }}
          secureTextEntry
          lImageStyle={gblobalStyle.imgLock}
          rigthImgStyle={gblobalStyle.rImge}
        />
        <InputFields
          placeholder="Confirm Password"
          lImg={Images.Password}
          {...{formik}}
          rImg={Images.eye}
          name="ConfirmPassword"
          containerStyle={{
            ...gblobalStyle.inputContainer,
            marginTop: moderateScale(0),
          }}
          secureTextEntry
          lImageStyle={gblobalStyle.imgLock}
          rigthImgStyle={gblobalStyle.rImge}
        />
        <FlexDirRow
          style={{
            marginLeft: moderateScale(30),
            gap: 5,
          }}>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => setIsChecked(!isChecked)}>
            <Image
              source={isChecked ? Images.Check : Images.CheckBox}
              style={{
                height: moderateScale(14),
                width: moderateScale(14),
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>
          <Text style={[medium(12), {color: COLORS.lightText}, {}]}>
            I have read the terms of use and I agree.
          </Text>
        </FlexDirRow>
        <Button
          title="Register"
          style={styles.btnContainer}
          onPress={() => formik.handleSubmit()}
        />
      </ScrollView>
      <Text style={[regular(15),MB(16), {color: COLORS.black},{alignSelf:"center"}]}>
        Already have an account?{' '}
        <Text onPress={()=>{
          navigate("Login")
        }} style={[bold(15), {color: COLORS.primary}]}>Login.</Text>
      </Text>
    </ImageBackground>
  );
};

export default Register;

const styles = StyleSheet.create({
  mainlogo: {
    height: moderateScale(196),
    width: moderateScale(200),
    alignSelf: 'center',
    marginTop: moderateScale(31),
  },
  btnContainer: {
    width: '94%',
    alignSelf: 'center',
    borderRadius: moderateScale(6),
    padding: moderateScale(10),
    marginTop:moderateScale(15)
  },
});

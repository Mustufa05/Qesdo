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
  MR,
  MT,
  regular,
} from '../../../constants/Utils';
import {COLORS} from '../../../constants/Colors';
import {loginSchema} from '../../../Utils/schema/Auth.schema';
import {gblobalStyle} from '../../../constants/Global';
import {useFormik} from 'formik';
import FlexDirRow from '../../../components/Layout/FlexDirRow';
import InputFields from '../../../components/InputText/InputFields';
import Button from '../../../components/Button/Button';
import {navigate} from '../../../services/NavigationService';

type Props = {};

const Login = (props: Props) => {
  const [isChecked, setIsChecked] = useState(false);

  const initialValues = {
    email: isDevMode ? 'arabmustufa007@gmail.com' : '',
    password: isDevMode ? '123456' : '',
  };

  const formik = useFormik({
    initialValues,
    onSubmit: values => {
      navigate("Completeprofile")
      // console.log('first');
      // authController.login(values);
    },
    validationSchema: loginSchema,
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
          Login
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
        <TouchableOpacity onPress={()=>{
          navigate("ForgotPassword")
        }}>
          <Text
            style={[
              bold(15),
              MR(20),
              {color: COLORS.primary},
              {alignSelf: 'flex-end'},
            ]}>
            Forgot Password?
          </Text>
        </TouchableOpacity>
        <Button
          title="Login"
          style={styles.btnContainer}
          onPress={() => formik.handleSubmit()}
        />
        <Text
          style={[
            regular(14),
            MT(20),
            {color: COLORS.black},
            {alignSelf: 'center'},
          ]}>
          OR Login With
        </Text>
        <FlexDirRow justContent='space-evenly' style={{marginTop:moderateScale(18),alignSelf:"center",gap:15}}>
          <TouchableOpacity activeOpacity={0.6}>
            <Image
              source={Images.FB}
              style={{
                height: moderateScale(58),
                width: moderateScale(58),
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.6}>
            <Image
              source={Images.Apple}
              style={{
                height: moderateScale(58),
                width: moderateScale(58),
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.6}>
            <Image
              source={Images.Google}
              style={{
                height: moderateScale(58),
                width: moderateScale(58),
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.6}>
            <Image
              source={Images.X}
              style={{
                height: moderateScale(58),
                width: moderateScale(58),
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>
        </FlexDirRow>
      </ScrollView>
      <Text
        style={[
          regular(15),
          MB(16),
          {color: COLORS.black},
          {alignSelf: 'center'},
        ]}>
        Don’t have an account?
        <Text
          onPress={() => {
            navigate('Register');
          }}
          style={[bold(15), {color: COLORS.primary}]}>
          Register.
        </Text>
      </Text>
    </ImageBackground>
  );
};

export default Login;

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

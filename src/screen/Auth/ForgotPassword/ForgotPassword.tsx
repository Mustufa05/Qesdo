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
import {goBack, navigate} from '../../../services/NavigationService';

type Props = {};

const ForgotPassword = (props: Props) => {
  const [isChecked, setIsChecked] = useState(false);

  const initialValues = {
    email: isDevMode ? 'arabmustufa007@gmail.com' : '',
    password: isDevMode ? '123456' : '',
  };

  const formik = useFormik({
    initialValues,
    onSubmit: values => {
        goBack()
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
          Forgot Password
        </Text>
        <Text
          style={[
            regular(15),
            {color: COLORS.gray},
            {
              lineHeight: 24,
              textAlign: 'center',
              alignItems: 'center',
              marginHorizontal: 20,
              marginTop:moderateScale(32)
            },
          ]}>
          Enter your registered Email Address to Begin The Account Recovery
          Process.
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
        <Button
          title="Submit"
          style={styles.btnContainer}
          onPress={() => formik.handleSubmit()}
        />
      </ScrollView>
    </ImageBackground>
  );
};

export default ForgotPassword;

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
    marginTop:moderateScale(5)
  },
});

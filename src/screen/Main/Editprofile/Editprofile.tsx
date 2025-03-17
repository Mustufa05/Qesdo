import {
  Alert,
  FlatList,
  Image,
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import Images from '../../../constants/Images';
import {moderateScale} from 'react-native-size-matters';
import FlexDirRow from '../../../components/Layout/FlexDirRow';
import {bold, HEIGHT, semiBold} from '../../../constants/Utils';
import {COLORS} from '../../../constants/Colors';
import {useFormik} from 'formik';
import moment from 'moment';
import Button from '../../../components/Button/Button';
import {goBack, navigate} from '../../../services/NavigationService';
import {Fonts} from '../../../constants/Fonts';

const Editprofile = () => {
  const sportsData = [
    {name: 'Tennis', img: Images.Tennis},
    {name: 'Football', img: Images.Football},
    {name: 'Pedal', img: Images.Pedal},
    {name: 'Swimming', img: Images.Swimming},
    {name: 'Hockey', img: Images.Hockey},
    {name: 'Badminton', img: Images.Badminton},
  ];
  const adjustedsportsData = [...sportsData];
  while (adjustedsportsData.length % 4 !== 0) {
    adjustedsportsData.push({name: '', img: null});
  }

  const EatingData = [
    {name: 'Restaurant', img: Images.Restaurant},
    {name: 'Breakfast', img: Images.Breakfast},
    {name: 'Picnic', img: Images.Picnic},
  ];
  const adjustedEatingData = [...EatingData];
  while (adjustedEatingData.length % 4 !== 0) {
    adjustedEatingData.push({name: '', img: null});
  }

  const GameData = [
    {name: 'Gaming', img: Images.Gaming},
    {name: 'Board games', img: Images.Boardgames},
    {name: 'Mind games', img: Images.Mindgames},
  ];

  const adjustedGameDataData = [...GameData];
  while (adjustedGameDataData.length % 4 !== 0) {
    adjustedGameDataData.push({name: '', img: null});
  }

  const [selectedDate, setSelectedDate] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  const initialValues = {
    firstName: '',
    dateOfBirth: '',
    gender: '',
  };

  const formik = useFormik({
    initialValues,
    onSubmit: values => {
      console.log('Form Data:', values);
      navigate('Sport');
    },
  });

  const onChange = (event: any, date: moment.MomentInput) => {
    setShowPicker(false);
    if (date) {
      const currentYear = new Date().getFullYear();
      const selectedYear = moment(date).toDate().getFullYear();

      if (selectedYear <= currentYear) {
        const formattedDate = moment(date).format('DD/MM/YYYY');
        setSelectedDate(formattedDate);
        formik.setFieldValue('dateOfBirth', formattedDate);
      } else {
        Alert.alert('You cannot select a future year.');
      }
    }
  };

  const [buttonBottom, setButtonBottom] = useState(0);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setButtonBottom(-30);
      },
    );

    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setButtonBottom(0);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{flex: 1}}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        >
        <ImageBackground source={Images.BGIMage} style={{flex: 1}}>
          <ImageBackground
            source={Images.Header}
            style={{height: HEIGHT * 0.189}}
            resizeMode="contain">
            <FlexDirRow
              justContent="space-between"
              style={{marginHorizontal: 16, marginTop: moderateScale(40)}}>
              <TouchableOpacity
                onPress={() => {
                  goBack();
                }}
                activeOpacity={0.6}>
                <Image
                  style={{
                    height: moderateScale(24),
                    width: moderateScale(24),
                  }}
                  source={Images.Arrowback}
                />
              </TouchableOpacity>

              <Text style={[semiBold(20), {color: COLORS.white}, {flex: 0.78}]}>
                Edit Profile
              </Text>
            </FlexDirRow>
            <TouchableOpacity activeOpacity={1} style={styles.profileContainer}>
              <Image source={Images.UserDP} style={styles.profileImage} />
            </TouchableOpacity>
          </ImageBackground>
          <View style={{marginTop: HEIGHT * 0.11, paddingHorizontal: 20}}>
            <Text style={[bold(16), {color: COLORS.black}]}>
              Your first name
            </Text>
            <View style={styles.vwinput}>
              <Image source={Images.user} style={styles.icon} />
              <TextInput
                placeholder="Enter your first name"
                placeholderTextColor={'#969696'}
                style={styles.input}
                value={formik.values.firstName}
                onChangeText={formik.handleChange('firstName')}
                onBlur={formik.handleBlur('firstName')}
              />
            </View>
          </View>
          <View style={{marginTop: moderateScale(20), paddingHorizontal: 20}}>
            <Text style={[bold(16), {color: COLORS.black}]}>Your E-Mail</Text>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setShowPicker(true)}
              style={styles.vwinput}>
              <Image source={Images.myevents} style={styles.icon} />
              <TextInput
                placeholder="DD/MM/YYYY"
                placeholderTextColor={'#969696'}
                style={styles.input}
                value={selectedDate}
                editable={false}
              />
            </TouchableOpacity>
            {formik.touched.dateOfBirth && formik.errors.dateOfBirth && (
              <Text style={{color: 'red'}}>{formik.errors.dateOfBirth}</Text>
            )}
          </View>
          {showPicker && (
            <DateTimePicker
              value={new Date()}
              mode="date"
              display="default"
              maximumDate={new Date()}
              onChange={onChange}
            />
          )}
          <Text
            style={[
              bold(20),
              {color: 'black'},
              {marginLeft: moderateScale(24), marginTop: moderateScale(20)},
            ]}>
            Sport
          </Text>
          <FlatList
            data={adjustedsportsData}
            numColumns={4}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.grid}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  activeOpacity={0.6}
                  style={styles.item}
                  onPress={() => {}}>
                  <Image source={item.img} style={styles.image} />
                  <Text style={styles.itemText}>{item.name}</Text>
                </TouchableOpacity>
              );
            }}
          />
          <Text
            style={[
              bold(20),
              {color: 'black'},
              {marginLeft: moderateScale(24), marginTop: moderateScale(20)},
            ]}>
            Eating out
          </Text>
          <FlatList
            data={adjustedEatingData}
            numColumns={4}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.grid}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  activeOpacity={0.6}
                  style={styles.item}
                  onPress={() => {}}>
                  <Image source={item.img} style={styles.image} />
                  <Text style={styles.itemText}>{item.name}</Text>
                </TouchableOpacity>
              );
            }}
          />
          <Text
            style={[
              bold(20),
              {color: 'black'},
              {marginLeft: moderateScale(24), marginTop: moderateScale(20)},
            ]}>
            Games
          </Text>
          <FlatList
            data={adjustedGameDataData}
            numColumns={4}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.grid}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  activeOpacity={0.6}
                  style={styles.item}
                  onPress={() => {}}>
                  <Image source={item.img} style={styles.image} />
                  <Text style={styles.itemText}>{item.name}</Text>
                </TouchableOpacity>
              );
            }}
          />
          <Button
            title="Further"
            style={[styles.btnContainer, {bottom: buttonBottom}]}
            onPress={() => {
              formik.setTouched({
                firstName: true,
                dateOfBirth: true,
                gender: true,
              });
              formik.handleSubmit();
            }}
          />
        </ImageBackground>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Editprofile;

const styles = StyleSheet.create({
  grid: {
    marginHorizontal: moderateScale(20),
  },
  item: {
    flex: 1,
    alignItems: 'center',
    borderRadius: moderateScale(10),
    marginTop: moderateScale(15),
  },
  selectedItem: {
    backgroundColor: '#F5F5F5',
    borderRadius: moderateScale(10),
  },
  image: {
    width: moderateScale(51),
    height: moderateScale(51),
    borderRadius: 30,
  },
  btnContainer: {
    width: '94%',
    alignSelf: 'center',
    borderRadius: moderateScale(6),
    padding: moderateScale(10),
    marginTop: moderateScale(15),
  },
  input: {
    color: COLORS.black,
    flex: 1,
  },
  vwinput: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: moderateScale(13),
    borderColor: '#D9D9D9',
  },
  icon: {
    height: moderateScale(24),
    width: moderateScale(24),
    marginRight: moderateScale(10),
  },
  profileContainer: {
    alignSelf: 'center',
    shadowColor: '#D9D9D9',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 3,
    width: moderateScale(110),
    height: moderateScale(110),
    borderRadius: moderateScale(55),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
  profileImage: {
    height: moderateScale(100),
    width: moderateScale(100),
    borderRadius: moderateScale(50),
  },
  itemText: {
    fontSize: 15,
    color: '#1C1B1F',
    textAlign: 'center',
    marginTop: moderateScale(5),
    fontFamily: Fonts.Medium,
  },
});

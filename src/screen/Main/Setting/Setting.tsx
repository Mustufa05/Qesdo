import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import Header from '../../../components/Header';
import {MT, regular, semiBold} from '../../../constants/Utils';
import {moderateScale} from 'react-native-size-matters';
import Images from '../../../constants/Images';
import FlexDirRow from '../../../components/Layout/FlexDirRow';
import {Fonts} from '../../../constants/Fonts';
import Thumb from '../../../components/Slider/Thumb';
import Rail from '../../../components/Slider/Rail';
import RailSelected from '../../../components/Slider/RailSelected';
import Label from '../../../components/Slider/Label';
import Notch from '../../../components/Slider/Notch';
import MySlider from '../../../components/Slider/Slider';
import {COLORS} from '../../../constants/Colors';
import {navigate} from '../../../services/NavigationService';
import {store} from '../../../Store/Data/Store';
import {logOut} from '../../../Store/Data/Auth/AuthSlice';

const Setting = () => {
  const [report, setReport] = useState(true);
  const [nowAvailable, setnowAvailable] = useState(false);
  const [vibration, setVibration] = useState(false);
  const [sound, setSound] = useState(true);
  const [low, setLow] = useState<number>(1);
  const [high, sethigh] = useState<number>(100);
  const [ageLow, setAgeLow] = useState<number>(1);
  const [ageHigh, setAgeHigh] = useState<number>(100);
  const [PushNotifications, setPushNotifications] = useState(true);
  const [EventUpdate, setEventUpdate] = useState(false);
  const [Memories, setMemories] = useState(true);

  return (
    <View style={styles.container}>
      <Header title="Institution" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: moderateScale(50)}}>
        <Text style={[semiBold(15), MT(15), styles.centerText]}>Profile</Text>

        <TouchableOpacity
          onPress={() => {
            navigate('Editprofile');
          }}
          activeOpacity={0.8}
          style={styles.btnprofile}>
          <Image source={Images.UserDP} style={styles.profileImage} />
          <Text style={[semiBold(16), styles.profileText]}>Jenny Wilson</Text>
          <Image source={Images.Right} style={styles.icon} />
        </TouchableOpacity>

        <Text style={[semiBold(15), MT(20), styles.centerText]}>Messages</Text>
        <View style={styles.settingRow}>
          <View style={{flexDirection: 'row', gap: 26}}>
            <Image
              source={Images.chat}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
              }}
            />
            <View>
              <Text style={[semiBold(14), {color: COLORS.black}]}>Report</Text>
              <Text
                style={[
                  regular(12),
                  {color: COLORS.black},
                  {marginTop: moderateScale(7)},
                ]}>
                Someone sent you a new message
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setReport(!report)}
            activeOpacity={0.8}>
            <Image
              source={report ? Images.On : Images.off}
              style={styles.toggleImage}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.settingRow}>
          <View style={{flexDirection: 'row', gap: 26}}>
            <Image
              source={Images.vibrate}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                resizeMode: 'contain',
              }}
            />
            <Text style={[semiBold(14), {color: COLORS.black}]}>
              In-app vibration
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => setVibration(!vibration)}
            activeOpacity={0.8}>
            <Image
              source={vibration ? Images.On : Images.off}
              style={styles.toggleImage}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.settingRow}>
          <View style={{flexDirection: 'row', gap: 26}}>
            <Image
              source={Images.sound}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                resizeMode: 'contain',
              }}
            />
            <Text style={[semiBold(14), {color: COLORS.black}]}>
              In-app sound
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => setSound(!sound)}
            activeOpacity={0.8}>
            <Image
              source={sound ? Images.On : Images.off}
              style={styles.toggleImage}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => {
            navigate('Mypost');
          }}
          style={styles.optionRow}>
          <FlexDirRow style={{gap: 26}}>
            <Image
              source={Images.Explore}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                tintColor: 'black',
              }}
            />
            <Text style={[semiBold(14), {color: COLORS.black}]}>My post</Text>
          </FlexDirRow>

          <Image source={Images.Right} style={styles.icon} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            navigate('Notification');
          }}
          style={styles.optionRow}>
          <FlexDirRow style={{gap: 26}}>
            <Image
              source={Images.notificationvlack}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                tintColor: 'black',
              }}
            />
            <View>
              <Text style={[semiBold(14), {color: COLORS.black}]}>
                See the notification of
              </Text>
              <Text
                style={[
                  regular(12),
                  {color: COLORS.black},
                  {marginTop: moderateScale(7)},
                ]}>
                The Manager
              </Text>
            </View>
          </FlexDirRow>
          <Image source={Images.Right} style={styles.icon} />
        </TouchableOpacity>
        <Text style={[semiBold(15), MT(19), styles.centerText]}>Location</Text>

        <TouchableOpacity
          activeOpacity={0.8}
          style={{...styles.optionRow, marginTop: moderateScale(10)}}>
          <FlexDirRow style={{gap: 26}}>
            <Image
              source={Images.locationfill}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                tintColor: 'black',
              }}
            />
            <Text style={[semiBold(14), {color: COLORS.black}]}>Location</Text>
          </FlexDirRow>
          <Text style={[semiBold(14), {color: COLORS.black}]}>
            My Current Location
          </Text>
        </TouchableOpacity>
        <View
          style={{
            borderBottomWidth: 1,
            borderBottomColor: '#E9E9E9',
            marginHorizontal: 20,
          }}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              ...styles.optionRow,
              marginTop: moderateScale(10),
              borderBottomWidth: 0,
              paddingVertical: moderateScale(0),
              marginHorizontal: moderateScale(0),
            }}>
            <FlexDirRow style={{gap: 26}}>
              <Image
                source={Images.distance}
                style={{
                  height: moderateScale(24),
                  width: moderateScale(24),
                  tintColor: 'black',
                }}
              />
              <Text style={[semiBold(14), {color: COLORS.black}]}>
                Maximum Distance
              </Text>
            </FlexDirRow>
            <Text
              style={[{fontSize: 14, fontWeight: '600', color: COLORS.black}]}>
              {`${high} KM`}
            </Text>
          </TouchableOpacity>
          <View style={{width: '100%', marginTop: -10, bottom: 10}}>
            <MySlider
              maxRange={high}
              minRange={low}
              setMaxRange={sethigh}
              setMinRange={setLow}
            />
          </View>
        </View>
        <View
          style={{
            borderBottomWidth: 1,
            borderBottomColor: '#E9E9E9',
            marginHorizontal: 20,
          }}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              ...styles.optionRow,
              marginTop: moderateScale(10),
              borderBottomWidth: 0,
              paddingVertical: moderateScale(0),
              marginHorizontal: moderateScale(0),
            }}>
            <FlexDirRow style={{gap: 26}}>
              <Image
                source={Images.Daterange}
                style={{
                  height: moderateScale(24),
                  width: moderateScale(24),
                  tintColor: 'black',
                }}
              />
              <Text style={[semiBold(14), {color: COLORS.black}]}>
                Age range
              </Text>
            </FlexDirRow>
            <Text
              style={[{fontSize: 14, fontWeight: '600', color: COLORS.black}]}>
              {`${ageLow}-${ageHigh}`}
            </Text>
          </TouchableOpacity>
          <View style={{width: '100%', marginTop: -10, bottom: 10}}>
            <MySlider
              maxRange={ageHigh}
              minRange={ageLow}
              setMaxRange={setAgeHigh}
              setMinRange={setAgeLow}
            />
          </View>
        </View>
        <View style={styles.settingRow}>
          <View style={{flexDirection: 'row', gap: 26}}>
            <Image
              source={Images.fluentperson}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
              }}
            />
            <View>
              <Text style={styles.txtNowAvailable}>
                Show the 'Now Available' option for Qessers
              </Text>
              <Text style={styles.txtQessers}>
                Qessers who are near you will receive a notification that you
                are now available to hang out.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setnowAvailable(!nowAvailable)}
            activeOpacity={0.8}>
            <Image
              source={nowAvailable ? Images.On : Images.off}
              style={{...styles.toggleImage, marginLeft: moderateScale(-30)}}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.settingRow}>
          <View style={{flexDirection: 'row', gap: 26}}>
            <Image
              source={Images.notificationon}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                resizeMode: 'contain',
              }}
            />
            <Text style={[semiBold(14), {color: COLORS.black}]}>
              Push Notifications
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => setPushNotifications(!PushNotifications)}
            activeOpacity={0.8}>
            <Image
              source={PushNotifications ? Images.On : Images.off}
              style={styles.toggleImage}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.settingRow}>
          <View style={{flexDirection: 'row', gap: 26}}>
            <Image
              source={Images.myevents}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                resizeMode: 'contain',
              }}
            />
            <Text style={[semiBold(14), {color: COLORS.black}]}>
              Event Update
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => setEventUpdate(!EventUpdate)}
            activeOpacity={0.8}>
            <Image
              source={EventUpdate ? Images.On : Images.off}
              style={styles.toggleImage}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.settingRow}>
          <View style={{flexDirection: 'row', gap: 26}}>
            <Image
              source={Images.memories}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                resizeMode: 'contain',
              }}
            />
            <Text style={[semiBold(14), {color: COLORS.black}]}>Memories</Text>
          </View>
          <TouchableOpacity
            onPress={() => setMemories(!Memories)}
            activeOpacity={0.8}>
            <Image
              source={Memories ? Images.On : Images.off}
              style={styles.toggleImage}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => {
            navigate('CustomerService');
          }}
          style={styles.optionRow}>
          <FlexDirRow style={{gap: 26}}>
            <Image
              source={Images.customer}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                tintColor: 'black',
              }}
            />
            <Text style={[semiBold(14), {color: COLORS.black}]}>
              Customer Service
            </Text>
          </FlexDirRow>

          <Image source={Images.Right} style={styles.icon} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            store.dispatch(logOut());
          }}
          style={styles.optionRow}>
          <FlexDirRow style={{gap: 26}}>
            <Image
              source={Images.logout}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                tintColor: 'black',
              }}
            />
            <Text style={[semiBold(14), {color: COLORS.black}]}>Log Out</Text>
          </FlexDirRow>

          <Image source={Images.Right} style={styles.icon} />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Setting;

const styles = StyleSheet.create({
  txtNowAvailable: {
    fontFamily: Fonts.SemiBold,
    fontSize: 14,
    color: 'black',
  },
  txtQessers: {
    fontFamily: Fonts.Regular,
    fontSize: 12,
    color: 'black',
    maxWidth: moderateScale(250),
    marginTop: moderateScale(5),
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  centerText: {
    color: 'black',
    alignSelf: 'center',
  },
  btnprofile: {
    backgroundColor: 'white',
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 10,
    marginHorizontal: moderateScale(15),
    marginTop: moderateScale(14),
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(5),
    gap: 15,
    paddingHorizontal: moderateScale(19),
  },
  profileImage: {
    height: moderateScale(48),
    width: moderateScale(48),
  },
  profileText: {
    color: 'black',
    flex: 1,
  },
  icon: {
    height: moderateScale(24),
    width: moderateScale(24),
    resizeMode: 'contain',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(10),
    borderBottomWidth: 1,
    borderBottomColor: '#E9E9E9',
    marginHorizontal: moderateScale(20),
  },

  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: moderateScale(15),
    borderBottomWidth: 1,
    borderBottomColor: '#E9E9E9',
    marginHorizontal: moderateScale(20),
  },
  toggleImage: {
    height: moderateScale(27),
    width: moderateScale(47),
    resizeMode: 'contain',
  },
});

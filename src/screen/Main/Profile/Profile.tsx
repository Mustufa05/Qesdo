import {
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Images from '../../../constants/Images';
import {bold, HEIGHT, MT, regular, semiBold} from '../../../constants/Utils';
import Header from '../../../components/Header';
import FlexDirRow from '../../../components/Layout/FlexDirRow';
import {moderateScale} from 'react-native-size-matters';
import {goBack, navigate} from '../../../services/NavigationService';
import {COLORS} from '../../../constants/Colors';
import {Fonts} from '../../../constants/Fonts';
import Button from '../../../components/Button/Button';

type Props = {};

const ActivitiesData = [
  {name: 'Table Tennis', img: Images.Tabletennis},
  {name: 'Dinner', img: Images.Dinner},
  {name: 'Travel', img: Images.Tennis},
  {name: 'Laser gaming', img: Images.Lasergaming},
  {name: 'Escape room', img: Images.Escaperoom},
];

const data = [
  {
    id: '1',
    title: 'Vandelpark',
    time: '15:30',
    participants: '5/5',
    name: 'Qessers',
    distance: '2.6',
    km: 'km Breda',
    ago: '58 Mins ago',
    image: Images.Img1,
    profile: Images.DP,
  },
];

const Profile = (props: Props) => {
  return (
    <View style={{flex:1,backgroundColor:"white"}}>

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

        <Text style={[semiBold(20), {color: COLORS.white}]}>
          Complete Profile
        </Text>
        <TouchableOpacity onPress={()=>{
          navigate("Setting")
        }}> 
          <Image
            style={{
              height: moderateScale(24),
              width: moderateScale(24),
            }}
            source={Images.Settings}
          />
        </TouchableOpacity>
      </FlexDirRow>
    </ImageBackground>
    <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: HEIGHT*0.15 }} showsVerticalScrollIndicator={false}>
      
      <TouchableOpacity activeOpacity={1} style={styles.profileContainer}>
        <Image source={Images.UserDP} style={styles.profileImage} />
      </TouchableOpacity>
      <Text
        style={[
          bold(19),
          MT(19),
          {color: COLORS.black},
          {alignSelf: 'center'},
        ]}>
        Jenny Wilson
      </Text>
      <Text style={[regular(15), {color: '#475569'}, {alignSelf: 'center'}]}>
        Photographers
      </Text>
      <Text
        style={[
          bold(20),
          MT(25),
          {color: '#020202'},
          {marginLeft: moderateScale(18)},
        ]}>
        Interest
      </Text>
      <View>
        <FlatList
          data={ActivitiesData}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{marginTop: moderateScale(20)}}
          renderItem={({item}) => {
            return (
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.horizontalItem}>
                <Image source={item.img} style={styles.horizontalImage} />
                <Text style={styles.horizontalText}>{item.name}</Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
      <Text
        style={[
          bold(20),
          MT(20),
          {color: COLORS.black},
          {alignSelf: 'center'},
        ]}>
        Recent Qessers
      </Text>
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => {
          navigate('Details');
        }}>
        <Image source={Images.Img1} style={styles.image1} />

        <View style={styles.details}>
          <Text style={styles.title}>
            Vandelpark <Text style={styles.time}>15:30</Text>
          </Text>

          <View style={styles.infoRow}>
            <Image
              source={Images.team}
              style={{
                height: moderateScale(20),
                width: moderateScale(20),
                resizeMode: 'contain',
              }}
            />
            <Text style={styles.infoText}>
              3/5
              <Text
                style={{
                  fontFamily: Fonts.Regular,
                  fontSize: 15,
                  color: '#100E20',
                  marginRight: 3,
                }}>
                Qessers
              </Text>
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Image
              source={Images.location}
              style={{
                height: moderateScale(20),
                width: moderateScale(20),
                resizeMode: 'contain',
              }}
            />
            <Text style={styles.infoText}>2.6</Text>
            <Text
              style={{
                fontFamily: Fonts.Regular,
                fontSize: 15,
                color: '#100E20',
                marginRight: 3,
              }}>
              km Breda
            </Text>
            <Text
              style={{
                fontFamily: Fonts.Regular,
                fontSize: 15,
                color: '#100E20',
                marginRight: 3,
              }}>
              58 Mins ago
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.shadowContainer} activeOpacity={1}>
            <Image source={Images.UserDP} style={styles.profilePic} />
          </TouchableOpacity>

          <Button
            title="Joined"
            style={styles.btnContainer}
            onPress={() => {}}
          />
        </View>
      </TouchableOpacity>
      </ScrollView>
    </View>

  );
};

export default Profile;

const styles = StyleSheet.create({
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
  image: {
    width: moderateScale(51),
    height: moderateScale(51),
    borderRadius: 30,
  },
  horizontalItem: {
    alignItems: 'center',
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
    marginRight: moderateScale(10),
  },
  horizontalImage: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: moderateScale(20),
  },
  horizontalText: {
    fontSize: moderateScale(14),
    color: 'black',
    marginLeft: moderateScale(8),
    fontFamily: Fonts.Medium,
    marginTop: moderateScale(5),
  },
  /////////////////////////
  btnContainer: {
    width: '70%',
    alignSelf: 'flex-end',
    borderRadius: moderateScale(6),
    padding: moderateScale(10),
    marginRight: moderateScale(5),
  },
  card: {
    backgroundColor: '#EFEFEF',
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginHorizontal: moderateScale(29),
    marginTop: moderateScale(30),
  },
  image1: {
    width: '90%',
    height: 180,
    marginTop: moderateScale(15),
    alignSelf: 'center',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  details: {
    marginTop: moderateScale(10),
    marginLeft: moderateScale(32),
  },
  title: {
    fontSize: 15,
    color: '#100E20',
    fontFamily: Fonts.SemiBold,
  },
  time: {
    fontSize: 15,
    fontFamily: Fonts.Regular,
    color: '#100E20',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 5,
  },
  infoText: {
    fontSize: 15,
    color: '#100E20',
    marginLeft: 5,
    fontFamily: Fonts.Bold,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    justifyContent: 'space-between',
    marginLeft: moderateScale(32),
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  shadowContainer: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    borderRadius: 25,
    padding: 5,
  },
  joinButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

import React from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {moderateScale} from 'react-native-size-matters';
import Button from '../Button/Button';
import {Fonts} from '../../constants/Fonts';
import Images from '../../constants/Images';
import {navigate} from '../../services/NavigationService';

interface Item {
  image: string | {uri: string};
  title: string;
  time: string;
  participants: string;
  name: string;
  distance: string;
  km: string;
  ago: string;
  profile: string | {uri: string};
}

const HomeCard = ({item}: {item: Item}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => {
        navigate('Details');
      }}>
      <Image
        source={typeof item.image === 'string' ? {uri: item.image} : item.image}
        style={styles.image}
      />

      <View style={styles.details}>
        <Text style={styles.title}>
          {item.title} <Text style={styles.time}>{item.time}</Text>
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
            {item.participants}{' '}
            <Text
              style={{
                fontFamily: Fonts.Regular,
                fontSize: 15,
                color: '#100E20',
                marginRight: 3,
              }}>
              {item.name}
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
          <Text style={styles.infoText}>{item.distance}</Text>
          <Text
            style={{
              fontFamily: Fonts.Regular,
              fontSize: 15,
              color: '#100E20',
              marginRight: 3,
            }}>
            {item.km}
          </Text>
          <Text
            style={{
              fontFamily: Fonts.Regular,
              fontSize: 15,
              color: '#100E20',
              marginRight: 3,
            }}>
            {item.ago}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.shadowContainer} activeOpacity={1}>
          <Image
            source={
              typeof item.profile === 'string'
                ? {uri: item.profile}
                : item.profile
            }
            style={styles.profilePic}
          />
        </TouchableOpacity>

        <Button title="Joined" style={styles.btnContainer} onPress={() => {}} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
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
  image: {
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

export default HomeCard;

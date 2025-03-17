import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Header from '../../../components/Header';
import Images from '../../../constants/Images';
import {HEIGHT} from '../../../constants/Utils';
import HomeCard from '../../../components/Cards/HomeCard';
import {moderateScale} from 'react-native-size-matters';
import Button from '../../../components/Button/Button';
import {Fonts} from '../../../constants/Fonts';

type Props = {};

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
  {
    id: '2',
    title: 'River Rafting',
    time: '12:00',
    participants: '4/5',
    name: 'Qessers',
    distance: '5.3 ',
    km: 'km Amsterdam',
    ago: '2 Hours ago',
    image: Images.Img2,
    profile: Images.UserDP,
  },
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

const Mypost = (props: Props) => {
  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <Header title="My Posts" />
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: HEIGHT * 0.1,
        }}
        renderItem={({item}) => {
          return (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => {
                // navigate('Details');
              }}>
              <Image
                source={
                  typeof item.image === 'string'
                    ? {uri: item.image}
                    : item.image
                }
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
                <Button
                  title="Edit Post"
                  style={styles.btnContainer}
                  onPress={() => {}}
                />
                <Button
                  title="Delete Post"
                  style={{...styles.btnContainer,flex:1,marginLeft:-5}}
                  onPress={() => {}}
                />
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default Mypost;

const styles = StyleSheet.create({
  btnContainer: {
    borderRadius: moderateScale(6),
    padding: moderateScale(10),
    flex:1
  },
  card: {
    backgroundColor: '#EFEFEF',
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginHorizontal: moderateScale(25),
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
    marginTop: 10,
    flexDirection: 'row',
    marginHorizontal: moderateScale(11),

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

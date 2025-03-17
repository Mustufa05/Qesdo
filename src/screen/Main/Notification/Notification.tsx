import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Header from '../../../components/Header';
import Images from '../../../constants/Images';
import {Fonts} from '../../../constants/Fonts';
import {moderateScale} from 'react-native-size-matters';
import LinearGradient from 'react-native-linear-gradient';

const notifications = [
  {
    id: '1',
    type: 'Group Update',
    time: 'Today | 15:36 PM',
    message: 'Kim wants to be added to the group',
    buttons: ['Accept', 'Reject'],
    image: Images.User1,
  },
  {
    id: '2',
    type: 'New Update',
    time: 'Today | 15:36 PM',
    message: 'The Host updated the Qes!',
    image: Images.User2,
  },
  {
    id: '3',
    type: 'Meet Update',
    time: 'Today | 15:36 PM',
    message: 'Stacy’s just 2.8 km away. Meet now?',
    buttons: ['Yes', 'No'],
    image: Images.User3,
  },
  {
    id: '4',
    type: 'Group Update',
    time: 'Today | 15:36 PM',
    message: 'Maureen has left the group',
    image: Images.UserDP,
  },
  {
    id: '5',
    type: 'Group Update',
    time: 'Today | 15:36 PM',
    message: 'There are Qessers nearby who are \nready to meet up now!',
    image: Images.DP,
  },
];

const trimMessage = (message:any, wordLimit = 30) => {
  if (!message) return '';
  const words = message.split(' ');
  return words.length > wordLimit
    ? words.slice(0, wordLimit).join(' ') + '...'
    : message;
};

const Notification = () => {
  return (
    <View style={styles.container}>
      <Header title="Notification" />
      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.card}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image source={item.image} style={styles.avatar} />
              <View>
                <Text style={styles.type}>{item.type}</Text>
                <Text style={styles.time}>{item.time}</Text>
                <Text style={styles.message}>{trimMessage(item.message)}</Text>
                {item.buttons && (
                  <View style={styles.buttonContainer}>
                    {item.buttons.map((btn, index) => (
                      <TouchableOpacity activeOpacity={0.8} key={index}>
                        {btn === 'Accept' || btn === 'Yes' ? (
                          <LinearGradient
                            colors={['#E62F83', '#941EB9', '#7513CB']}
                            start={{x: 0, y: 0}}
                            end={{x: 1, y: 0}}
                            style={styles.acceptButton}>
                            <Text style={styles.acceptText}>{btn}</Text>
                          </LinearGradient>
                        ) : (
                          <View style={styles.rejectButton}>
                            <Text style={styles.rejectText}>{btn}</Text>
                          </View>
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default Notification;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: 'white'},
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E9E9E9',
  },
  row: {flexDirection: 'row', alignItems: 'center'},
  avatar: {width: 40, height: 40, borderRadius: 20, marginRight: 10},
  type: {color: 'black', fontSize: 14, fontFamily: Fonts.SemiBold},
  time: {
    fontSize: 12,
    color: 'black',
    marginBottom: 4,
    fontFamily: Fonts.Regular,
  },
  message: {
    fontSize: 14,
    color: 'black',
    fontFamily: Fonts.Regular,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: moderateScale(10),
    gap: 10,
    alignItems: 'center',
  },
  acceptButton: {
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'transparent',
    // marginTop: moderateScale(10),
  },
  rejectButton: {
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  acceptText: {color: 'white', fontFamily: Fonts.Medium, fontSize: 14},
  rejectText: {color: '#475569', fontFamily: Fonts.Medium, fontSize: 14},
});

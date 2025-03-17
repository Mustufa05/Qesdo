import React from 'react';
import {View, Text, FlatList, Image, StyleSheet, TouchableOpacity} from 'react-native';
import Header from '../../../components/Header';
import Images from '../../../constants/Images';
import {COLORS} from '../../../constants/Colors';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../../constants/Fonts';
import { navigate } from '../../../services/NavigationService';

const chatData = [
  {
    id: '1',
    title: 'Have a Picnic together',
    message: 'can everyone come ?',
    time: '08:43',
    icon: Images.Picnic,
  },
  {
    id: '2',
    title: 'Badminton  ',
    message: 'Will do, super, thank you 😊❤️',
    time: 'Tue',
    icon: Images.Badminton,
  },
  {
    id: '3',
    title: 'Running',
    message: 'how much km you done?',
    time: 'Sun',
    icon: Images.Run,
  },
  {
    id: '4',
    title: 'Pedal',
    message: 'Well Played Buddy?',
    time: '23 Mar',
    icon: Images.Pedal,
  },
  {
    id: '5',
    title: 'Concert',
    message: 'Nice test i love it 😂😂',
    time: '18 Mar',
    icon: Images.Concert,
  },
];

const Chat = () => {
  return (
    <View style={styles.container}>
      <Header title="Chat" hideFirstImage lastImage={Images.search} />
      <FlatList
        data={chatData}
        contentContainerStyle={{
          marginTop: moderateScale(26),
        }}
        renderItem={({item}) => (
          <TouchableOpacity onPress={()=>{
                navigate("GroupChatList")
          }} style={styles.chatItem}>
            <Image source={item.icon} style={styles.icon} />
            <View style={styles.chatDetails}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.message}>{item.message}</Text>
            </View>
            <Text style={styles.time}>{item.time}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default Chat;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
    marginHorizontal: moderateScale(24),
    marginBottom: moderateScale(20),
    paddingBottom: moderateScale(10),
  },
  icon: {
    width: moderateScale(51),
    height: moderateScale(51),
    borderRadius: 51 / 25.5,
    marginRight: 12,
  },
  chatDetails: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    color: COLORS.black,
    fontFamily: Fonts.Bold,
  },
  message: {
    fontSize: 15,
    color: '#475569',
    fontFamily: Fonts.Regular,
  },
  time: {
    fontSize: 15,
    color: '#475569',
    fontFamily: Fonts.Regular,
  },
});

import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  StyleSheet,
  FlatList,
  TextInput,
} from 'react-native';
import Popover from 'react-native-popover-view';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../../constants/Colors';
import Images from '../../../constants/Images';
import Header from '../../../components/Header';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../../constants/Fonts';

const GroupChatList = () => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'I commented on Figma, I want to add some fancy icons. Do you have any icon set?',
      sender: 'Jessika Morgan',
      profile: Images.User1,
      time: '12:00 PM',
    },
    {
      id: '2',
      text: 'I am in a process of designing some. When do you need them?',
      sender: 'user',
      time: '',
    },
    {
      id: '3',
      text: 'Next month?',
      sender: 'Sam Doe',
      profile: Images.User2,
      time: '08:12 AM',
    },
    {
      id: '4',
      text: 'I am almost finish. Please give me your email, I will ZIP them and send you as soon as I’m finished.',
      sender: 'user',
      time: '',
    },
  ]);
  const [inputText, setInputText] = useState('');

  const sendMessage = () => {
    if (inputText.trim().length > 0) {
      setMessages([
        ...messages,
        {
          id: Math.random().toString(),
          text: inputText,
          sender: 'user',
          time: 'Just now',
        },
      ]);
      setInputText('');
    }
  };

  const [popoverVisible, setPopoverVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleOptionPress = (option: string) => {
    setSelectedOption(option);
    setPopoverVisible(false);

    if (option === 'Block') {
      Alert.alert('Confirm', 'Are you sure you want to block this user?', [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Block', onPress: () => console.log('User Blocked')},
      ]);
    } else if (option === 'Report') {
      Alert.alert('Report', 'This chat has been reported.');
    } else if (option === 'Leave') {
      Alert.alert('Leave Group', 'Are you sure you want to leave?', [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Leave', onPress: () => console.log('Left Group')},
      ]);
    }
  };
  ////////////////////////////////////////////////////////////
  const renderItem = ({item}: any) => (
    <View>
      <View
        style={[
          styles.messageContainer,
          item.sender === 'user' ? styles.userMessage : styles.otherMessage,
        ]}>
        <View style={styles.messageBubble}>
          {item.sender !== 'user' && (
            <Text style={styles.senderName}>{item.sender}</Text>
          )}
          <Text
            style={item.sender === 'user' ? styles.userText : styles.otherText}>
            {item.text}
          </Text>
        </View>
      </View>
    </View>
  );
  return (
    <View style={styles.container}>
      <Header
        title="Chat"
        lastImage={Images.more}
        onLastImage={() => setPopoverVisible(true)}
      />
      <Popover
        isVisible={popoverVisible}
        arrowSize={{width: 0, height: 0}}
        popoverStyle={styles.popover}
        onRequestClose={() => setPopoverVisible(false)}
        from={<TouchableOpacity style={{alignSelf: 'flex-end'}} />}>
        <View style={styles.popoverMenu}>
          {['Report', 'Block', 'Leave'].map(option => (
            <TouchableOpacity
              key={option}
              style={styles.menuItemWrapper}
              onPress={() => handleOptionPress(option)}>
              {selectedOption === option ? (
                <LinearGradient
                  colors={['#A100F2', '#FF3062']}
                  style={styles.gradientOption}>
                  <View style={styles.menuItem}>
                    <Image
                      source={
                        option === 'Report'
                          ? Images.Report
                          : option === 'Block'
                          ? Images.Block
                          : Images.logout
                      }
                      style={[styles.menuIcon, {tintColor: '#FFF'}]}
                    />
                    <Text style={[styles.menuText, {color: '#FFF'}]}>
                      {option}
                    </Text>
                  </View>
                </LinearGradient>
              ) : (
                <View style={styles.menuItem}>
                  <Image
                    source={
                      option === 'Report'
                        ? Images.Report
                        : option === 'Block'
                        ? Images.Block
                        : Images.logout
                    }
                    style={[styles.menuIcon, {tintColor: 'black'}]}
                  />
                  <Text style={styles.menuText}>{option}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </Popover>
      <View style={styles.snedcontainer}>
        <Text
          style={{
            alignSelf: 'center',
            fontFamily: Fonts.Regular,
            fontSize: 13,
            color: 'black',
            marginTop: moderateScale(30),
          }}>
          1 FEB 12:00
        </Text>

        <FlatList
          data={messages}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={{paddingBottom: 80}}
        />
        <View style={styles.inputContainer}>
          <TouchableOpacity onPress={sendMessage}>
            <Image
              source={Images.Sendimg}
              style={{
                height: moderateScale(35),
                width: moderateScale(35),
                marginRight: moderateScale(10),
              }}
            />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Message"
            value={inputText}
            onChangeText={setInputText}
          />
          <TouchableOpacity onPress={sendMessage}>
            <Image
              source={Images.Send}
              style={{height: moderateScale(24), width: moderateScale(24)}}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default GroupChatList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  popover: {
    borderRadius: 6,
  },
  popoverMenu: {
    width: 151,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  menuItemWrapper: {
    width: '100%',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingLeft: moderateScale(15),
  },
  menuIcon: {
    width: moderateScale(24),
    height: moderateScale(24),
    marginRight: 8,
    resizeMode: 'contain',
  },
  menuText: {
    fontSize: 15,
    fontFamily: Fonts.Bold,
    color: 'black',
  },
  gradientOption: {
    width: '110%',
    marginTop: moderateScale(5),
    marginBottom: moderateScale(5),
  },
  ////////////////////////////////////////////
  senderName: {
    fontFamily: Fonts.Regular,
    fontSize: 13,
    color: '#E62F83',
  },
  snedcontainer: {
    flex: 1,
    backgroundColor: 'white',
    padding: 10,
  },
  userText: {
    fontFamily: Fonts.Regular,
    fontSize: 13,
    color: 'white',
  },
  otherText: {
    fontFamily: Fonts.Regular,
    fontSize: 13,
    color: 'black',
  },
  messageContainer: {
    maxWidth: '75%',
    padding: 10,
    borderRadius: 17,
    marginVertical: 5,
  },
  userMessage: {
    backgroundColor: '#A100F2',
    alignSelf: 'flex-end',
  },
  otherMessage: {
    backgroundColor: '#E5E5E5',
    alignSelf: 'flex-start',
  },

  inputContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: '#EFEFEF',
    borderRadius: 15,
    paddingHorizontal: 15,
    alignItems: 'center',
    marginHorizontal: moderateScale(10),
    padding: moderateScale(4),
  },
  input: {
    flex: 1,
    height: 45,
  },
});

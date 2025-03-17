import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Header from '../../../components/Header';
import {bold, ML, MT} from '../../../constants/Utils';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../../constants/Fonts';
import DropDownWithInput from '../../../components/InputText/DropDownWithInputs';
import {RFValue} from 'react-native-responsive-fontsize';
import Images from '../../../constants/Images';
import PhotoOfActivity from '../../../components/PhotoOfActivity/PhotoOfActivity';
import FlexDirRow from '../../../components/Layout/FlexDirRow';
import Button from '../../../components/Button/Button';

const Post = () => {
  const [time, setTime] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [description, setDescription] = useState<string>('');
  const [automatic, setautomatic] = useState(false);
  const [request, setrequest] = useState(false);
  const [QueNow, setQueNow] = useState(false);

  const onTimeChange = (event: any, selectedTime?: Date) => {
    setShowPicker(Platform.OS === 'ios');
    if (selectedTime) {
      setTime(selectedTime);
    }
  };
  const [Document, setDocument] = useState(Images.UP);

  const [SelectCategory, setSelectCategory] = useState([
    {id: 'Tennis', name: 'Tennis'},
    {id: 'Football', name: 'Football'},
    {id: 'Pedal', name: 'Pedal'},
    {id: 'Swimming', name: 'Swimming'},
    {id: 'Hockey', name: 'Hockey'},
    {id: 'Badminton', name: 'Badminton'},
    {id: 'Restaurant', name: 'Restaurant'},
    {id: 'Gaming', name: 'Gaming'},
  ]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <View style={styles.container}>
      <Header title="Describe the Qes" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: moderateScale(30)}}>
        <Text style={[bold(15), ML(16), MT(15), {color: 'black'}]}>Title</Text>
        <TextInput
          style={styles.input}
          placeholderTextColor={'#475569'}
          placeholder="Barbecuing together"
        />

        <Text style={styles.txthowmany}>
          How many people would you like to join the Qes?
        </Text>
        <View style={styles.row}>
          <View style={styles.inputBox}>
            <Text style={styles.label}>Group Size</Text>
            <TextInput
              style={{...styles.input, marginLeft: moderateScale(0)}}
              placeholderTextColor={'#475569'}
              placeholder="15"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputBox}>
            <Text style={{...styles.label, marginBottom: moderateScale(10)}}>
              Time
            </Text>
            <TouchableOpacity
              style={styles.timeInput}
              onPress={() => setShowPicker(true)}>
              <Text style={styles.timeText}>
                {time.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        {showPicker && (
          <DateTimePicker
            value={time}
            mode="time"
            display="default"
            onChange={onTimeChange}
          />
        )}

        <View style={styles.descriptionBox}>
          <Text style={{...styles.label, marginBottom: moderateScale(10)}}>
            Description
          </Text>
          <TextInput
            style={styles.descriptionInput}
            placeholderTextColor={'#475569'}
            placeholder="Write here"
            multiline
            maxLength={250}
            onChangeText={text => setDescription(text)}
            value={description}
          />
          <Text style={styles.charCount}>{description.length}/250</Text>
        </View>
        <Text
          style={{
            ...styles.label,
            marginLeft: moderateScale(16),
          }}>
          Choose Category
        </Text>
        <DropDownWithInput
          data={SelectCategory}
          setDvalue={setSelectedCategory}
          value={selectedCategory}
          placeholder="select category"
          placeholderStyle={{
            color: 'black',
            fontFamily: Fonts.Regular,
            fontSize: 15,
          }}
          mainContStyle={{
            marginBottom: moderateScale(20),
            borderWidth: 1,
            borderColor: '#E3E3E3',
            marginHorizontal: moderateScale(16),
            borderRadius: moderateScale(15),
            height: moderateScale(52),
          }}
        />
        <Text
          style={{
            ...styles.label,
            marginLeft: moderateScale(16),
          }}>
          Choose Location
        </Text>
        <View
          style={{
            ...styles.input,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <TextInput
            style={{
              flex: 1,
              fontFamily: Fonts.Regular,
              fontSize: 15,
              color: 'black',
            }}
            placeholderTextColor={'#475569'}
            placeholder="Location"
          />
          <Image
            source={Images.location}
            style={{
              height: moderateScale(24),
              width: moderateScale(24),
            }}
          />
        </View>
        <Text
          style={{
            ...styles.label,
            marginLeft: moderateScale(16),
            marginTop: moderateScale(20),
          }}>
          Photo of activity
        </Text>
        <PhotoOfActivity {...{Document, setDocument}} />
        <FlexDirRow
          style={{
            marginLeft: moderateScale(24),
            marginTop: moderateScale(20),
            gap: 13,
          }}>
          <TouchableOpacity
            onPress={() => {
              setautomatic(!automatic);
            }}>
            <Image
              source={automatic ? Images.CheckBox : Images.Check}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                borderRadius: 5,
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>
          <Text
            style={{
              fontFamily: Fonts.Regular,
              fontSize: 15,
              color: '#000000',
            }}>
            Add Automatically
          </Text>
        </FlexDirRow>
        <FlexDirRow
          style={{
            marginLeft: moderateScale(24),
            marginTop: moderateScale(20),
            gap: 13,
          }}>
          <TouchableOpacity
            onPress={() => {
              setrequest(!request);
            }}>
            <Image
              source={request ? Images.CheckBox : Images.Check}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                borderRadius: 5,
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>
          <Text
            style={{
              fontFamily: Fonts.Regular,
              fontSize: 15,
              color: '#000000',
            }}>
            Add on request
          </Text>
        </FlexDirRow>
        <FlexDirRow
          style={{
            marginLeft: moderateScale(24),
            marginTop: moderateScale(20),
            gap: 13,
          }}>
          <TouchableOpacity
            onPress={() => {
              setQueNow(!QueNow);
            }}>
            <Image
              source={QueNow ? Images.CheckBox : Images.Check}
              style={{
                height: moderateScale(24),
                width: moderateScale(24),
                borderRadius: 5,
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>
          <Text
            style={{
              fontFamily: Fonts.Regular,
              fontSize: 15,
              color: '#000000',
            }}>
            {'Qes now! Urgent, boosted, or \nfor members available now.'}
          </Text>
        </FlexDirRow>
        <Button title="Post" style={[styles.btnContainer]} onPress={() => {}} />
      </ScrollView>
    </View>
  );
};

export default Post;

const styles = StyleSheet.create({
  btnContainer: {
    width: '98%',
    alignSelf: 'center',
    borderRadius: moderateScale(6),
    padding: moderateScale(10),
    marginTop: moderateScale(20),
    marginBottom: moderateScale(20),
  },
  charCount: {
    alignSelf: 'flex-end',
    marginTop: 5,
    color: '#475569',
    fontSize: moderateScale(13),
    fontFamily: Fonts.Regular,
  },

  container: {flex: 1, backgroundColor: 'white'},
  input: {
    borderWidth: 1,
    borderColor: '#E3E3E3',
    borderRadius: 15,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    color: 'black',
    marginTop: moderateScale(10),
    marginHorizontal: moderateScale(16),
    fontFamily: Fonts.Regular,
    fontSize: 15,
  },
  txthowmany: {
    color: '#475569',
    fontFamily: Fonts.Regular,
    fontSize: 15,
    marginTop: moderateScale(3),
    marginLeft: moderateScale(16),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateScale(20),
    marginHorizontal: moderateScale(16),
  },
  inputBox: {
    width: '48%',
    justifyContent: 'center',
  },
  label: {
    color: 'black',
    fontSize: moderateScale(15),
    fontFamily: Fonts.Bold,
  },
  timeInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E3E3E3',
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    height: moderateScale(45),
    justifyContent: 'space-between',
  },
  timeText: {
    color: 'black',
    fontSize: moderateScale(14),
  },
  descriptionBox: {
    marginTop: moderateScale(20),
    marginHorizontal: moderateScale(16),
  },
  descriptionInput: {
    borderWidth: 1,
    borderColor: '#E3E3E3',
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    color: 'black',
    height: moderateScale(169),
    textAlignVertical: 'top',
    fontFamily: Fonts.Regular,
    fontSize: 15,
  },
});

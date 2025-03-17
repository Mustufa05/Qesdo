import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  ToastAndroid,
} from 'react-native';
import Header from '../../../components/Header';
import {COLORS} from '../../../constants/Colors';
import {moderateScale} from 'react-native-size-matters';
import Images from '../../../constants/Images';
import Button from '../../../components/Button/Button';
import {navigate} from '../../../services/NavigationService';
import {Fonts} from '../../../constants/Fonts';

const ActivitiesData = [
  {name: 'Bowl', img: Images.Bowl},
  {name: 'Cards', img: Images.Cards},
  {name: 'Shuffle', img: Images.Shuffle},
  {name: 'Laser gaming', img: Images.Lasergaming},
  {name: 'Escape room', img: Images.Escaperoom},
  {name: 'Mini Golf', img: Images.MiniGolf},
   {name: 'art Activity', img: Images.artActivity},
  {name: 'Karaoke', img: Images.Karaoke},

];

const adjustedActivitiesData = [...ActivitiesData];
while (adjustedActivitiesData.length % 4 !== 0) {
  adjustedActivitiesData.push({name: '', img: null}); 
}

const Activities = () => {
  const [selectedSports, setSelectedSports] = useState<string[]>([]);

  const toggleSelection = (name: string) => {
    if (selectedSports.includes(name)) {
      setSelectedSports(selectedSports.filter(item => item !== name));
    } else {
      setSelectedSports([...selectedSports, name]);
    }
  };

  const handleNext = () => {
    // if (selectedSports.length === 0) {
    //   ToastAndroid.show('Please select at least one sport', ToastAndroid.SHORT);
    // } else {
      navigate('Spirituality');
    // }
  };

  return (
    <View style={styles.container}>
      <Header title="Interests" />
      <Text style={styles.title}>Activities</Text>
      <FlatList
        data={ActivitiesData}
        numColumns={4}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.grid}
        renderItem={({item}) => {
          if (!item.name) {
            return <View style={styles.emptyItem} />;
          }

          const isSelected = selectedSports.includes(item.name);
          return (
            <TouchableOpacity
              activeOpacity={0.6}
              style={[
                styles.item,
                isSelected && styles.selectedItem,
                {
                  borderWidth: 2,
                  borderColor: isSelected ? COLORS.primary : 'transparent',
                },
              ]}
              onPress={() => toggleSelection(item.name)}>
              <Image source={item.img} style={styles.image} />
              <Text
                style={[styles.itemText, isSelected && styles.selectedText]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
      <Button title="Next" style={styles.btnContainer} onPress={handleNext} />
    </View>
  );
};

export default Activities;

const styles = StyleSheet.create({
  btnContainer: {
    width: '94%',
    alignSelf: 'center',
    borderRadius: moderateScale(6),
    padding: moderateScale(10),
    marginTop: moderateScale(15),
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  title: {
    fontSize: moderateScale(20),
    color: COLORS.black,
    marginTop: moderateScale(10),
    marginLeft: moderateScale(24),
    fontFamily: Fonts.Bold,
  },
  grid: {
    marginHorizontal: moderateScale(20),
  },
  item: {
    flex: 1,
    alignItems: 'center',
    borderRadius: moderateScale(10),
    marginTop: moderateScale(20),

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
  itemText: {
    fontSize: 15,
    color: '#1C1B1F',
    textAlign: 'center',
    marginTop: moderateScale(5),
    fontFamily: Fonts.Medium,

  },
  selectedText: {
    color: COLORS.primary,
  },
  emptyItem: {
    flex: 1,
    marginTop: moderateScale(20),
  },
});

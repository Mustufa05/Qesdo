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

const SpareTimeData = [
  {name: 'Strand', img: Images.Strand},
  {name: 'Festival', img: Images.Festival},
  {name: 'Amusement', img: Images.Amusement},
  {name: 'Spa Day', img: Images.SpaDay},
  {name: 'Zoo', img: Images.Zoo},
  {name: 'Scholarship', img: Images.Scholarship},
  {name: 'Museums', img: Images.Museums},
  {name: 'Cruise', img: Images.Cruise},
  {name: 'Musical', img: Images.Musical},
  {name: 'Bioscope', img: Images.Bioscope},
  {name: 'Club', img: Images.Club},
  {name: 'Party', img: Images.Party},
  {name: 'Concert', img: Images.Concert},
  {name: 'Casino', img: Images.Casino},
  {name: 'Walking the dog', img: Images.Walkingthedog},
  {name: 'Theater', img: Images.Theater},
  {name: 'Making Music', img: Images.MakingMusic},
  {name: 'Library', img: Images.Library},
];

const adjustedSpareTimeData = [...SpareTimeData];
while (adjustedSpareTimeData.length % 4 !== 0) {
  adjustedSpareTimeData.push({name: '', img: null});
}

const SpareTime = () => {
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
      navigate('Activities');
    // }
  };

  return (
    <View style={styles.container}>
      <Header title="Interests" />
      <Text style={styles.title}>Spare Time</Text>
      <FlatList
        data={adjustedSpareTimeData}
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

export default SpareTime;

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

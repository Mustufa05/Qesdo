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

const EatingData = [
  {name: 'Restaurant', img: Images.Restaurant},
  {name: 'Breakfast', img: Images.Breakfast},
  {name: 'Picnic', img: Images.Picnic},
  {name: 'Dinner', img: Images.Dinner},
  {name: 'Brunch', img: Images.Brunch},
  {name: 'Bar', img: Images.Bar},
  {name: 'Drinks', img: Images.drinks},
  {name: 'Barbecue', img: Images.Barbecue},
  {name: 'Hight tea', img: Images.Highttea},
  {name: 'Eating \ntogether', img: Images.Eatingtogether},
  {name: 'Lunch', img: Images.Lunch},
];

const adjustedEatingData = [...EatingData];
while (adjustedEatingData.length % 4 !== 0) {
  adjustedEatingData.push({name: '', img: null}); 
}

const Eating = () => {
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
      navigate('Games');
    // }
  };

  return (
    <View style={styles.container}>
      <Header title="Interests" />
      <Text style={styles.title}>Eating out</Text>
      <FlatList
        data={adjustedEatingData}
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

export default Eating;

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

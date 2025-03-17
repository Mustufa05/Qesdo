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

const sportsData = [
  {name: 'Tennis', img: Images.Tennis},
  {name: 'Football', img: Images.Football},
  {name: 'Pedal', img: Images.Pedal},
  {name: 'Swimming', img: Images.Swimming},
  {name: 'Hockey', img: Images.Hockey},
  {name: 'Badminton', img: Images.Badminton},
  {name: 'The Golf', img: Images.TheGolf},
  {name: 'Table Tennis', img: Images.Tabletennis},
  {name: 'Volleyball', img: Images.Volleyball},
  {name: 'Basketball', img: Images.Basketball},
  {name: 'Damn', img: Images.Damn},
  {name: 'Dancing', img: Images.Dancing},
  {name: 'Boxing', img: Images.Boxing},
  {name: 'Fitness', img: Images.Fitness},
  {name: 'Zumba', img: Images.Zumba},
  {name: 'Roelen', img: Images.Roelen},
  {name: 'Workout \nTogether', img: Images.WorkoutTogether},
  {name: 'Baseball', img: Images.Baseball},
  {name: 'Handball', img: Images.Handball},
  {name: 'Gourmet', img: Images.Gourmet},
  {name: 'Skate', img: Images.Skate},
  {name: 'Run', img: Images.Run},
  {name: 'Walking', img: Images.Walking},
  {name: 'Softball', img: Images.Softball},
  {name: 'Watersport', img: Images.Watersport},
  {name: 'Skating', img: Images.Skating},
  {name: 'Fletsport', img: Images.fletsport},
  {name: 'Trefbal', img: Images.Trefbal},
  {name: 'Yoga', img: Images.Yoga},
  {name: 'Tablefootball', img: Images.tablefootball},
  {name: 'The Pool', img: Images.ThePool},
  {name: 'Squash', img: Images.Squash},
];

const Sport = () => {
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
    //   // ToastAndroid.show('Please select at least one sport', ToastAndroid.SHORT);
    // } else {
      navigate('Eating');
    // }
  };

  return (
    <View style={styles.container}>
      <Header title="Interests"
      
       />
      <Text style={styles.title}>Sport</Text>
      <FlatList
        data={sportsData}
        numColumns={4}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.grid}
        renderItem={({item}) => {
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
            <Text style={[styles.itemText, isSelected && styles.selectedText]}>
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

export default Sport;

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
    marginTop: moderateScale(15),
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
});

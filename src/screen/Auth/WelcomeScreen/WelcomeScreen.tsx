import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  ToastAndroid,
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { COLORS } from '../../../constants/Colors';
import Images from '../../../constants/Images';
import Header from '../../../components/Header';
import { bold } from '../../../constants/Utils';
import { Fonts } from '../../../constants/Fonts';
import Button from '../../../components/Button/Button';
import { navigate } from '../../../services/NavigationService';
import { store } from '../../../Store/Data/Store';
import { setAuthenticaiton } from '../../../Store/Data/Auth/AuthSlice';

const rulesData = [
  {
    id: 1,
    title: 'Be Kind',
    description:
      'Respect others and treat others as you would like to be treated.',
  },
  {
    id: 2,
    title: 'Stay Safe',
    description: 'Don’t give out personal information. Meet in public places.',
  },
  {
    id: 3,
    title: 'Cancel',
    description:
      'If you need to cancel, please inform the Qesser as soon as possible.',
  },
  { id: 4, title: 'Be Proactive', description: 'Always report bad behavior.' },
];

const WelcomeScreen = () => {
  const [selectedRules, setSelectedRules] = useState<number[]>([]);

  const toggleSelection = (id: number) => {
    if (selectedRules.includes(id)) {
      setSelectedRules(selectedRules.filter(ruleId => ruleId !== id));
    } else {
      setSelectedRules([...selectedRules, id]);
    }
  };

  const handleNext = () => {
    store.dispatch(setAuthenticaiton(true))
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F9F9F9' }}>
      <Header title="Welcome to Qesdo" />
      <Text style={[bold(20), styles.title]}>
        We kindly request that you read and comply with our rules.
      </Text>

      <FlatList
        data={rulesData}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => {
          const isSelected = selectedRules.includes(item.id);
          return (
            <TouchableOpacity
              style={[styles.ruleContainer, isSelected && styles.selectedRule]}
              onPress={() => toggleSelection(item.id)}
              activeOpacity={1}>
              <Image
                source={isSelected ? Images.Check : Images.CheckBox}
                style={styles.checkIcon}
              />
              <View style={{ flex: 1 }}>
                <Text style={[bold(16), styles.ruleTitle]}>{item.title}</Text>
                <Text style={styles.ruleDescription}>{item.description}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <Button title="Next" style={styles.btnContainer} onPress={handleNext} />
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  btnContainer: {
    width: '94%',
    alignSelf: 'center',
    borderRadius: moderateScale(6),
    padding: moderateScale(10),
    marginTop: moderateScale(15),
  },
  title: {
    color: COLORS.black,
    textAlign: 'center',
    marginTop: moderateScale(25),
  },
  listContainer: {
    paddingHorizontal: moderateScale(20),
    paddingTop: moderateScale(15),
  },
  ruleContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EFEFEF',
    padding: moderateScale(15),
    borderRadius: moderateScale(6),
    elevation: 2,
    marginVertical: moderateScale(8),
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  selectedRule: {},
  checkIcon: {
    height: moderateScale(25),
    width: moderateScale(25),
    resizeMode: 'contain',
    marginRight: moderateScale(12),
    marginTop: moderateScale(4),
  },
  ruleTitle: {
    color: COLORS.black,
  },
  ruleDescription: {
    color: COLORS.black,
    marginTop: moderateScale(4),
    fontSize: 14,
    fontFamily: Fonts.Light,
  },
});

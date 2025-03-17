import React from 'react';
import {View, FlatList, StyleSheet} from 'react-native';
import {COLORS} from '../../../constants/Colors';
import Header from '../../../components/Header';
import Images from '../../../constants/Images';
import HomeCard from '../../../components/Cards/HomeCard';
import { moderateScale } from 'react-native-size-matters';
import { HEIGHT } from '../../../constants/Utils';

const Home = () => {
  const data = [
    {
      id: '1',
      title: 'Vandelpark',
      time: '15:30',
      participants: '5/5',
      name:"Qessers",
      distance: '2.6',
      km:"km Breda",
      ago: '58 Mins ago',
      image: Images.Img1,
      profile: Images.DP,
    },
    {
      id: '2',
      title: 'River Rafting',
      time: '12:00',
      participants: '4/5',
      name:"Qessers",
      distance: '5.3 ',
      km:"km Amsterdam",
      ago: '2 Hours ago',
      image: Images.Img2,
      profile: Images.UserDP,
    },
    {
      id: '1',
      title: 'Vandelpark',
      time: '15:30',
      participants: '5/5',
      name:"Qessers",
      distance: '2.6',
      km:"km Breda",
      ago: '58 Mins ago',
      image: Images.Img1,
      profile: Images.DP,
    },
  ];

  return (
    <View style={styles.container}>
      <Header
        title="Home"
        firstImage={Images.search}
        lastImage={Images.DP}
        secondImage={Images.notification}
      />
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom:HEIGHT*0.15
        }}
        renderItem={({item}) => {
          return <HomeCard item={item} />;
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
});

export default Home;

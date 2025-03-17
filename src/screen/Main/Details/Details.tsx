import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Header from '../../../components/Header';
import Images from '../../../constants/Images';
import {bold, light, MT, regular, semiBold} from '../../../constants/Utils';
import {COLORS} from '../../../constants/Colors';
import {moderateScale} from 'react-native-size-matters';
import FlexDirRow from '../../../components/Layout/FlexDirRow';
import {Fonts} from '../../../constants/Fonts';
import Button from '../../../components/Button/Button';
import GroupIsFull from '../../../components/Modals/GroupIsFull';

type Props = {};

const Details = (props: Props) => {
    const [isVisible, setIsVisible] = useState(false);
    const handleOpen = () => setIsVisible(true);
    const confirmLogout = () => {
        setIsVisible(false);
      };
  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <Header
        title="Home"
        firstImage={Images.search}
        lastImage={Images.DP}
        secondImage={Images.notification}
      />
      <ImageBackground source={Images.BGIMage} style={{flex: 1}}>
        <Text
          style={[
            semiBold(15),
            MT(15),
            {color: COLORS.black},
            {alignSelf: 'center'},
          ]}>
          Qes details
        </Text>
        <Image source={Images.Img1} style={styles.image} />
        <Text
          style={[
            semiBold(15),
            {color: COLORS.black},
            {marginTop: moderateScale(18), marginLeft: moderateScale(29)},
          ]}>
          Vandelpark
        </Text>
        <FlexDirRow
          style={{
            alignItems: 'center',
            marginLeft: moderateScale(29),
            marginTop: moderateScale(18),
            gap: 5,
          }}>
          <Image
            source={Images.location}
            style={{
              height: moderateScale(24),
              width: moderateScale(24),
            }}
          />
          <Text style={[semiBold(15), {color: COLORS.black}]}>
            2.6
            <Text style={[regular(15), {color: COLORS.black}]}> km Breda</Text>
          </Text>
        </FlexDirRow>
        <FlexDirRow
          style={{marginLeft: moderateScale(29), marginTop: moderateScale(15)}}>
          <Text style={styles.txtdate}>Date</Text>
          <Text style={[semiBold(14), {color: COLORS.black}]}>Time</Text>
        </FlexDirRow>
        <FlexDirRow
          style={{marginLeft: moderateScale(29), marginTop: moderateScale(15)}}>
          <Text style={[light(12), {color: COLORS.black}, {flex: 0.48}]}>
            22nd January 2025
          </Text>
          <Text style={[light(12), {color: COLORS.black}]}>15:30 PM</Text>
        </FlexDirRow>
        <FlexDirRow
          style={{marginLeft: moderateScale(29), marginTop: moderateScale(15)}}>
          <Text style={[semiBold(14), {color: COLORS.black}, {flex: 0.9}]}>
            Qes created by
          </Text>
          <FlexDirRow style={{gap: 5}}>
            <Image
              source={Images.team}
              style={{height: moderateScale(20), width: moderateScale(20)}}
            />
            <Text style={[bold(15), {color: COLORS.black}]}>
              3/5
              <Text style={[regular(15), {color: COLORS.black}]}> Qessers</Text>
            </Text>
          </FlexDirRow>
        </FlexDirRow>
        <FlexDirRow
          style={{
            marginLeft: moderateScale(29),
            marginTop: moderateScale(15),
            gap: 15,
          }}>
          <Image
            source={Images.UserDP}
            style={{height: moderateScale(38), width: moderateScale(38)}}
          />
          <View>
            <Text style={[bold(16), {color: COLORS.black}]}>Ronald D.</Text>
            <FlexDirRow style={{gap: 8}}>
              <Image
                source={Images.Dote}
                style={{
                  height: moderateScale(15),
                  width: moderateScale(15),
                }}
              />
              <Text style={[light(13), {color: COLORS.black}]}>Active Now</Text>
            </FlexDirRow>
          </View>
        </FlexDirRow>
        <Button
          title="Open Chat"
          style={styles.btnContainer}
          onPress={handleOpen}
        />
        <Text
          style={[
            regular(15),
            {color: COLORS.black},
            {
              lineHeight: 20,
              marginLeft: moderateScale(44),
              marginRight: moderateScale(30),
            },
          ]}>
          Aliquam suscipit tempor sem, id lobortis augue pulvinar id.
          Suspendisse vel ante non nibh tristique convallis. Aliquam facilisis
          aliquet nisi, vel luctus justo fermentum vel. Nam euismod accumsan
          ipsum.
        </Text>
      </ImageBackground>
      <GroupIsFull
        isVisible={isVisible}
        onCancel={() => setIsVisible(false)}
        onExploreGroup={confirmLogout}
      />
    </View>
  );
};

export default Details;

const styles = StyleSheet.create({
  btnContainer: {
    width: '95%',
    alignSelf: 'center',
    borderRadius: moderateScale(6),
    padding: moderateScale(10),
    marginTop: moderateScale(15),
  },
  image: {
    width: '87%',
    height: 180,
    marginTop: moderateScale(15),
    alignSelf: 'center',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  txtdate: {
    flex: 0.45,
    fontFamily: Fonts.SemiBold,
    fontSize: 14,
    color: COLORS.black,
  },
  vwDote: {},
});

import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import {useGetStatusBarHeight} from '../../hooks/dimentionHook';
import FlexDirRow from '../Layout/FlexDirRow';
import Images from '../../constants/Images';
import {
  BCOLOR,
  CIRCLE,
  medium,
  MR,
  SQUARE,
  statusColor,
  Styles,
} from '../../constants/Utils';
import {useNavigation} from '@react-navigation/native';
import {moderateScale} from 'react-native-size-matters';
import {F, Fonts} from '../../constants/Fonts';
import {COLORS} from '../../constants/Colors';

interface Props {
  userName?: string;
  userImage?: any;
  activeStatus: 'offline' | 'online' | 'away';
  mainContainer?: ViewStyle;
}

const ChatHeader = ({
  activeStatus,
  userName,
  userImage,
  mainContainer,
}: Props) => {
  const paddingTop = useGetStatusBarHeight() + 10;
  const navigation = useNavigation();
  return (
    <View
      style={{
        paddingHorizontal: 15,
        paddingTop,
        // marginBottom: 10,
        paddingBottom: moderateScale(10),
        backgroundColor: 'white',
        ...mainContainer,
      }}>
      <FlexDirRow style={{justifyContent: 'space-between'}}>
        <NavigationIcon
          image={Images.BackArrow2}
          onPress={() => navigation.goBack()}
          tintColor={COLORS.secondary}
        />
        <FlexDirRow style={{alignItems: 'center'}}>
          <View>
            <View
              style={[
                CIRCLE(14),
                BCOLOR(statusColor(activeStatus)),
                {
                  position: 'absolute',
                  zIndex: 1,
                  left: moderateScale(22),
                  borderWidth: 1,
                  borderColor: COLORS.white,
                },
              ]}
            />
            <Image
              source={userImage}
              style={[CIRCLE(31), MR(10), BCOLOR(COLORS.gray)]}
              resizeMode="cover"
            />
          </View>
          <Text style={[medium(15)]}>{userName}</Text>
        </FlexDirRow>
        <View />
      </FlexDirRow>
    </View>
  );
};

export default ChatHeader;

const styles = StyleSheet.create({
  circledIcon: {
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 100,
  },
});

interface NavigationIcon {
  onPress?: () => void;
  image?: ImageSourcePropType;
  tintColor?: string;
  whiteBg?: boolean;
}

function NavigationIcon({image, onPress, tintColor, whiteBg}: NavigationIcon) {
  return (
    <Pressable {...{onPress}} style={[whiteBg && styles.circledIcon]}>
      {image && (
        <Image
          source={image}
          style={{...SQUARE(24), tintColor}}
          resizeMode="contain"
        />
      )}
    </Pressable>
  );
}

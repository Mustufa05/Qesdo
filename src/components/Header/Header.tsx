import {
  Image,
  ImageSourcePropType,
  Platform,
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
import {F_Family, SQUARE, Styles} from '../../constants/Utils';
import {useNavigation} from '@react-navigation/native';
import {moderateScale} from 'react-native-size-matters';
import {F, Fonts} from '../../constants/Fonts';
import {COLORS} from '../../constants/Colors';
import {useAppSelector} from '../../hooks/reduxHooks';
import {userDataSelector} from '../../Store/Data/Auth/AuthSlice';
import LinearGradient from 'react-native-linear-gradient';

interface Props {
  title?: string;
  secondImage?: ImageSourcePropType;
  thirdImage?: ImageSourcePropType;
  lastImage?: ImageSourcePropType;
  onLastImage?: () => void;
  onImage2?: () => void;
  onImage3?: () => void;
  tintColor2?: string;
  tintColor3?: string;
  tintColor?: string;
  whiteBg?: boolean;
  firstImage?: ImageSourcePropType;
  Clear?: boolean;
  tintColor4?: string;
  hideFirstImage?: boolean;
  mainContainer?: ViewStyle;
  tintColor1?: string;
  withNotification?: boolean;
  normalFontStyletext?: ViewStyle;
}

const Header = ({
  title,
  secondImage,
  lastImage,
  onImage2,
  onImage3,
  tintColor = 'white',
  tintColor2 = 'white',
  tintColor3 = 'white',
  tintColor1 = 'white',
  hideFirstImage,
  onLastImage,
  firstImage,
  thirdImage,
  mainContainer,
  tintColor4,
  whiteBg,
  withNotification,
  normalFontStyletext,
}: Props) => {
  const paddingTop = useGetStatusBarHeight() + 34;
  const navigation = useNavigation();
  return (
    <LinearGradient
      colors={['#E62F83', '#941EB9', '#7513CB']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      style={{
        paddingHorizontal: 15,
        paddingTop,
        // marginBottom: 10,
        paddingBottom: moderateScale(16),
        // backgroundColor: '#FFFFF',
        ...mainContainer,
      }}>
      <FlexDirRow style={{justifyContent: 'space-between'}}>
        {hideFirstImage ? (
          <>
            <View />
          </>
        ) : (
          <NavigationIcon
            image={firstImage ? firstImage : Images.Arrowback}
            onPress={() => navigation.goBack()}
            tintColor={tintColor1 ? tintColor1 : tintColor}
            {...{whiteBg}}
          />
        )}
        <Text
          style={{
            ...Styles.normalFontStyle,
            color: tintColor,
            position: 'absolute',
            width: '100%',
            // zIndex: -1,
            fontFamily: Fonts.SemiBold,
            fontSize: F(20),
            textAlign: 'center',
            ...normalFontStyletext,
          }}>
          {title}
        </Text>
        <FlexDirRow style={{gap: 15}}>
          {thirdImage && (
            <NavigationIcon
              image={thirdImage}
              onPress={onImage3}
              {...{tintColor: tintColor3, whiteBg}}
            />
          )}
          {secondImage && (
            <NavigationIcon
              onPress={onImage2}
              image={secondImage}
              {...{tintColor: tintColor2, whiteBg}}
            />
          )}
          {lastImage ? (
            <NavigationIcon
              image={lastImage}
              onPress={onLastImage}
              {...{
                // tintColor: tintColor4 ?? tintColor,
                whiteBg,
                withNotification,
              }}
            />
          ) : (
            // <View style={styles.circledIcon} />
            <View />
          )}
        </FlexDirRow>
      </FlexDirRow>
    </LinearGradient>
  );
};

export default Header;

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
  withNotification?: boolean;
}


export function NavigationIcon({
  image,
  onPress,
  tintColor,
  whiteBg,
  withNotification,
}: NavigationIcon) {
  const {notificationCount} = useAppSelector(userDataSelector);
  return (
    <>
      <Pressable {...{onPress}} style={[whiteBg && styles.circledIcon]}>
        {withNotification ? (
          <View
            style={{
              position: 'absolute',
              right: moderateScale(-10),
              bottom: moderateScale(12),
              zIndex: 999,
              backgroundColor: COLORS.white,
              alignItems: 'center',
              width: moderateScale(21),
              height:
                notificationCount && notificationCount > 0
                  ? moderateScale(21)
                  : 0,
              borderRadius: moderateScale(21),
              justifyContent: Platform.OS == 'ios' ? 'center' : undefined,
            }}>
            <Text
              style={[
                F_Family(Fonts.SemiBold),
                {includeFontPadding: false, color: 'black'},
              ]}>
              {notificationCount}
            </Text>
          </View>
        ) : (
          <></>
        )}
        {image && (
          <Image
            source={image}
            style={{...SQUARE(24), tintColor}}
            resizeMode="contain"
          />
        )}
      </Pressable>
    </>
  );
}

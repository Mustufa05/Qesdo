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
import {bold, semiBold, SQUARE, Styles} from '../../constants/Utils';
import {useNavigation} from '@react-navigation/native';
import {moderateScale} from 'react-native-size-matters';
import {F, Fonts} from '../../constants/Fonts';
import {COLORS} from '../../constants/Colors';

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
  hideLastImage?: boolean;
}

const TickerChatHeader = ({
  title,
  tintColor = 'black',
  onLastImage,
  mainContainer,
  hideLastImage,
}: Props) => {
  const paddingTop = useGetStatusBarHeight() + 10;
  const navigation = useNavigation();
  return (
    <View
      style={{
        paddingHorizontal: 15,
        paddingTop,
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
        <Text
          style={{
            ...Styles.normalFontStyle,
            color: tintColor,
            position: 'absolute',
            width: '100%',
            zIndex: -1,
            fontFamily: Fonts.Regular,
            fontSize: F(16),
            textAlign: 'center',
          }}>
          {title}
        </Text>
        {hideLastImage ? (
          <></>
        ) : (
          <Pressable
            onPress={onLastImage}
            style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={semiBold(13, COLORS.secondary)}>Notes</Text>
            <NavigationIcon
              image={Images.document}
              onPress={onLastImage}
              tintColor={COLORS.secondary}
            />
          </Pressable>
        )}
      </FlexDirRow>
    </View>
  );
};

export default TickerChatHeader;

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

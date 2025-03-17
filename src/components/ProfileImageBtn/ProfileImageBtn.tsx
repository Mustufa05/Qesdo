import {
  Image,
  ImageRequireSource,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Images from '../../constants/Images';
import {SQUARE, WIDTH, CIRCLE, Styles, MB} from '../../constants/Utils';
import RoundedButtons from '../Button/RoundedButtons';
import FlexDirRow from '../Layout/FlexDirRow';
import ImageSheet from '../TakeImage/ImageSheet';
import {Options} from 'react-native-image-crop-picker';
import {moderateScale} from 'react-native-size-matters';
import {COLORS} from '../../constants/Colors';
import {imgSrc} from '../../ApiService/core/ApiRequest';

type Props = {
  profileImg: ImageSourcePropType | any;
  isPressable?: boolean;
  setProfileImg?: any;
};

const options: Options = {
  mediaType: 'photo',
  cropperCircleOverlay: true,
  cropping: true,
  showCropGuidelines: false,
  showCropFrame: false,
};
const ProfileImageBtn = ({profileImg, isPressable, setProfileImg}: Props) => {
  const [visible, setVisible] = useState(false);
  const onCameraPress = (value: any) => {
    setProfileImg(value);
    setVisible(false);
  };
  const onGalleryPress = (value: any) => {
    setProfileImg(value);
    setVisible(false);
  };

  return (
    <View style={styles.profileContainer}>
      <Image
        source={{uri: profileImg?.path ? profileImg.path : imgSrc(profileImg)}}
        resizeMode="cover"
        style={{
          height: moderateScale(147),
          width: moderateScale(147),
          borderRadius: moderateScale(999),
          backgroundColor: COLORS.gray,
        }}
      />
      {!isPressable && (
        <Pressable style={styles.cameraButton} onPress={() => setVisible(true)}>
          <Image
            source={Images.Camera}
            style={[SQUARE(20), {tintColor: 'white'}]}
          />
        </Pressable>
      )}
      <ImageSheet
        visible={visible}
        setVisible={setVisible}
        onCameraPress={onCameraPress}
        onGalleryPress={onGalleryPress}
        ImageOptions={options}
      />
    </View>
  );
};

export default ProfileImageBtn;

const styles = StyleSheet.create({
  cameraButton: {
    backgroundColor: COLORS.banner,
    padding: moderateScale(13),
    borderRadius: moderateScale(100),
    position: 'absolute',
    bottom: moderateScale(0),
    right: moderateScale(0),
  },
  profileContainer: {
    alignSelf: 'center',
    // ...CIRCLE(WIDTH * 0.4),
    marginVertical: 10,
  },
});

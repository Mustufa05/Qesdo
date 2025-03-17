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
import {SQUARE, WIDTH, CIRCLE, Styles, MB, HEIGHT} from '../../constants/Utils';
import RoundedButtons from '../Button/RoundedButtons';
import FlexDirRow from '../Layout/FlexDirRow';
import ImageSheet from '../TakeImage/ImageSheet';
import {Options} from 'react-native-image-crop-picker';
import {moderateScale} from 'react-native-size-matters';
import {COLORS} from '../../constants/Colors';
import {imgSrc} from '../../ApiService/core/ApiRequest';

type Props = {
  Document: ImageSourcePropType | any;
  isPressable?: boolean;
  setDocument?: any;
};
const options: Options = {
  mediaType: 'photo',
  cropperCircleOverlay: true,
  // cropping: true,
  showCropGuidelines: false,
  showCropFrame: false,
};
const PhotoOfActivity = ({Document, isPressable, setDocument}: Props) => {
  const [visible, setVisible] = useState(false);
  const onCameraPress = (value: any) => {
    setDocument(value);
    setVisible(false);
  };
  const onGalleryPress = (value: any) => {
    setDocument(value);
    setVisible(false);
  };
  console.log(imgSrc(Document));

  return (
    <View style={styles.profileContainer}>
      <Pressable onPress={() => setVisible(true)}>
        <Image
          source={
            Document?.path
              ? {uri: Document?.path ? Document.path : imgSrc(Document)}
              : Document
          }
          resizeMode="stretch"
          style={{
            height: HEIGHT * 0.25,
            width: WIDTH * 0.9,
          }}
        />
        <Image
          source={Images.Cameraa}
          style={styles.cameraButton}
        />
      </Pressable>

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

export default PhotoOfActivity;

const styles = StyleSheet.create({
  cameraButton: {
    // backgroundColor: COLORS.white,
    padding: moderateScale(13),
    borderRadius: moderateScale(100),
    position: 'absolute',
    bottom: moderateScale(10),
    right: moderateScale(20),
    height:moderateScale(41),
    width:moderateScale(41)
  },
  profileContainer: {
    alignSelf: 'center',
    // ...CIRCLE(WIDTH * 0.4),
    // marginVertical: 10,
    marginTop: moderateScale(10),
  },
});

import {Alert, Linking, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import FlexDirRow from '../Layout/FlexDirRow';
import RoundedButtons from '../Button/RoundedButtons';
import Images from '../../constants/Images';
import {MB, Styles} from '../../constants/Utils';
import {getImage} from '../../hooks/Permissionhook';
import {Options} from 'react-native-image-crop-picker';
import { COLORS } from '../../constants/Colors';
import BottomSheet from '../BottomSheet/BottomSheet';

type Props = {
  visible: boolean;
  setVisible: any;
  onCameraPress: (value: any) => void;
  onGalleryPress: (value: any) => void;
  ImageOptions?: Options;
};

const ImageSheet = ({
  onCameraPress,
  onGalleryPress,
  setVisible,
  visible,
  ImageOptions,
}: Props) => {
  return (
    <BottomSheet visible={visible} setVisible={setVisible}>
      <>
        <Text style={[Styles.regular15, {textAlign: 'center'}, MB(20)]}>
          Choose Your Action
        </Text>
        <FlexDirRow
          style={[MB(50), {alignItems: 'center'}]}
          justContent="space-evenly">
          <View>
            <RoundedButtons
              image={Images.Camera}
              bgColor={COLORS.secondary}
              onPress={() => {
                getImage('camera', ImageOptions)
                  .then((res: any) => {
                    onCameraPress(res);
                  })
                  .catch(err => {
                    {
                      err == 'blocked' &&
                        Alert.alert(
                          'Permission Required!',
                          'To access the Camera, please enable the permission in your device settings.',
                          [
                            {text: 'Ok'},
                            {
                              text: 'Go to Settings',
                              onPress: () => Linking.openSettings(),
                            },
                          ],
                        );
                    }
                  });
              }}
            />
            <Text style={{textAlign: 'center', ...Styles.regular14}}>
              Camera
            </Text>
          </View>
          <View>
            <RoundedButtons
              image={Images.gallery}
              bgColor={COLORS.primary}
              onPress={() => {
                getImage('gallery', ImageOptions)
                  .then((res: any) => {
                    onGalleryPress(res);
                  })
                  .catch(err => {
                    {
                      err == 'blocked' &&
                        Alert.alert(
                          'Permission Required!',
                          'To access the Photo Library, please enable the permission in your device settings.',
                          [
                            {text: 'Ok'},
                            {
                              text: 'Go to Settings',
                              onPress: () => Linking.openSettings(),
                            },
                          ],
                        );
                    }
                  });
              }}
            />
            <Text style={{textAlign: 'center', ...Styles.regular14}}>
              Gallery
            </Text>
          </View>
        </FlexDirRow>
      </>
     </BottomSheet>
  );
};

export default ImageSheet;

const styles = StyleSheet.create({});

import {Platform} from 'react-native';
import {RFPercentage} from 'react-native-responsive-fontsize';

export enum Fonts {
  // regular = "",
  // semiBold = "",
  // bold = "",
  // medium = ""
  Bold = 'DMSans-Bold',
  ExtraBold = 'DMSans-ExtraBold',
  SemiBold = 'DMSans-SemiBold',
  Regular = 'DMSans-Regular',
  Medium = 'DMSans-Medium',
  Light = 'DMSans-Light',
}

export const F = (size: number) => {
  const val = Platform.OS === 'ios' ? size / 8 : size / 7;
  return RFPercentage(val);
};

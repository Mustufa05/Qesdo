import { Image, Platform, StyleSheet, Text, View } from "react-native";
import { DropdownProps } from "react-native-element-dropdown/lib/typescript/components/Dropdown/model";
import { ImageStyle, moderateScale, moderateVerticalScale, ViewStyle } from "react-native-size-matters";
import { medium, SQUARE } from "../../constants/Utils";
import { COLORS } from "../../constants/Colors";
import { Dropdown } from "react-native-element-dropdown";
import Images from "../../constants/Images";
import InputFields from "./InputFields";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts } from "../../constants/Fonts";

interface Props
  extends Omit<DropdownProps<any>, 'labelField' | 'valueField' | 'onChange'> {
  label?: string;
  dvalue?: any;
  setDvalue?: any;
  isRequiredLabel?: boolean;
  mainContStyle?: ViewStyle | ViewStyle[];
  rightIconStyle?: ImageStyle | ImageStyle[];
}

const DropDownWithInput = ({...props}: Props) => {
  return (
    <>
      {props.label && (
        <View
          style={[
            {
              marginVertical: moderateScale(2),
              // marginTop: moderateScale(20),
            },
          ]}>
          <Text
            style={[
              medium(14),
              {
                minWidth: moderateScale(150),
              },
            ]}>
            {props?.label}
            {props?.isRequiredLabel && (
              <Text
                style={{
                  color:"#B7B7B7",
                  fontFamily:Fonts.Medium,
                  fontSize:16

                }}>
                {' '}
                *
              </Text>
            )}
          </Text>
        </View>
      )}
      <Dropdown
        labelField="name"
        valueField="id"
        style={[styles.mainCont, props?.mainContStyle]}
        placeholderStyle={styles.placeHolder}
        // containerStyle={{height: RFValue(150)}}
        selectedTextStyle={styles.text}
        flatListProps={{bounces: false}}
        dropdownPosition="bottom"
        // statusBarIsTranslucent
        itemTextStyle={styles.text}
        showsVerticalScrollIndicator={false}
        renderRightIcon={() => {
          return (
            <>
              <Image
                source={Images.Downarrow}
                resizeMode="contain"
                style={[SQUARE(19), props?.rightIconStyle]}
              />
            </>
          );
        }}
        // activeColor="#bfbebe"
        onChange={item => {
          props.setDvalue(item.id);
        }}
        {...props}
      />
      {props.dvalue == 'Other' && <InputFields placeholder="Enter Here" />}
    </>
  );
};

export default DropDownWithInput;

const styles = StyleSheet.create({
  lItemCont: {
    borderWidth: 1,
    height: RFValue(45),
    borderColor: 'gray',
    backgroundColor: COLORS.black,
  },
  dItemCont: {
    borderWidth: 0,
    overflow: 'visible',
  },
  text: {
    fontSize: RFValue(13),
    color: "black",
    fontFamily: Fonts.Regular,
  },
  mainCont: {
    borderRadius: moderateScale(5),
    paddingHorizontal: moderateScale(10),
    paddingVertical:
      Platform.OS == 'android' ? moderateScale(10) : moderateScale(11),
    marginVertical: moderateVerticalScale(10),
    padding: RFValue(5),
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    marginTop: RFValue(9),
    // elevation: 3,
    // shadowColor: '#000',
    // shadowOffset: {width: 2, height: 2},
    // shadowOpacity: 0.2,
    // shadowRadius: 2,
    marginBottom:moderateScale(20),
    borderWidth:1,
    borderColor:"#D9D9D9",
    marginHorizontal:moderateScale(20)
  },
  placeHolder: {
    color:"#B7B7B7",
    fontSize: RFValue(12),
    paddingVertical: 0,
    fontFamily: Fonts.Regular,
  },
});

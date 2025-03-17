import { Dimensions, StyleSheet } from "react-native";
import { moderateScale } from "react-native-size-matters";

const WIDTH = Dimensions.get('window').width;
const HEIGHT = Dimensions.get('window').height;

export const gblobalStyle = StyleSheet.create({
    contaner: {
        flex: 1,
        backgroundColor: "white"
    },
    LoginHeader: {
        marginTop: HEIGHT * 0.1,
        // alignItems:"center"
    },
    txtline: {
        color: "lightgray",
    },

    imgLock: {
        height: moderateScale(20),
        width: moderateScale(20),
        resizeMode: "contain"
    },
    inputContainer: {
        borderRadius: moderateScale(6),
        justifyContent: "center",
        alignItems: "center",
        marginTop:moderateScale(20),
        marginHorizontal:moderateScale(13)
    },
    rImge: {
        height: moderateScale(25),
        width: moderateScale(25),
        resizeMode: "contain"
    },
    logoImage:{
        height:moderateScale(100),
        width:moderateScale(100),
        alignSelf:"center",
        borderRadius:10,
        resizeMode:"contain"
      }
})
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import React, { FC, ReactNode } from 'react'
import { moderateScale } from 'react-native-size-matters';
import { COLORS } from '../../constants/Colors';

interface Props {
    size?: number;
    onPress?: () => void;
    children?: ReactNode;
    image?: ImageSourcePropType;
    style?: ViewStyle
}

const PinkRoundButton: FC<Props> = ({ onPress, size = 28, children, image, style }) => {
    return (
        <TouchableOpacity
            style={{
                height: moderateScale(size), width: moderateScale(size), borderRadius: moderateScale(size), backgroundColor: COLORS.secondary,
                justifyContent: "center", alignItems: "center",
                ...style
            }}
            onPress={onPress}
        >

            {children}
            {image && <Image source={image} />}
        </TouchableOpacity>
    )
}

export { PinkRoundButton }

const styles = StyleSheet.create({})
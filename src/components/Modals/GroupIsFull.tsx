import React from 'react';
import {Modal, View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import {moderateScale} from 'react-native-size-matters';
import LinearGradient from 'react-native-linear-gradient';
import {Fonts} from '../../constants/Fonts';

type Props = {
  isVisible: boolean;
  onExploreGroup: () => void;
  onCancel: () => void;
};

const GroupIsFull = ({isVisible, onExploreGroup, onCancel}: Props) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onCancel}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Group Full</Text>
          <Text style={styles.description}>
            This group has reached its member capacity. Please explore other
            groups or wait for availability.
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={onExploreGroup}
              style={styles.gradientButton}>
              <LinearGradient
                colors={['#E62F83', '#941EB9', '#7513CB']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={styles.gradientBackground}>
                <Text style={styles.gradientText}>Explore Group</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: moderateScale(10),
    alignItems: 'center',
    paddingVertical: moderateScale(25),
    paddingHorizontal: moderateScale(20),
  },
  modalTitle: {
    fontSize: 15,
    fontFamily: Fonts.SemiBold,
    color: 'black',
    textAlign: 'center',
  },
  description: {
    fontFamily: Fonts.Regular,
    fontSize: 15,
    textAlign: 'center',
    marginTop: moderateScale(10),
    color: '#475569',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: moderateScale(20),
    
  },
  gradientButton: {
    borderRadius: moderateScale(6),
    overflow: 'hidden',
  },
  gradientBackground: {
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(29),
    borderRadius: moderateScale(6),
  },
  gradientText: {
    color: 'white',
    fontFamily: Fonts.Bold,
    fontSize: 15,
  },
  cancelButton: {
    backgroundColor: 'white',
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(45),
    borderRadius: moderateScale(6),
    marginLeft: moderateScale(10),
    borderWidth: 1,
    borderColor: '#EFEFEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
},

  cancelText: {
    color: 'black',
    fontFamily: Fonts.Bold,
    fontSize: 15,
  },
});

export default GroupIsFull;

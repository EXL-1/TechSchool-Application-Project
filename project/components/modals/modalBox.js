import React, { useState } from "react";
import { Modal, View, TouchableWithoutFeedback, Keyboard } from "react-native";
import { globalStyles } from "../../styles/globalStyles";
import { colors } from "../../styles/colors";
import CircularButton from "../buttons/circularButton";
import HeaderComponent from "../text/header";

// Modal Box Component with header, children, and close button
const ModalBoxComponent = ({
  title = "Modal Title",
  children,
  closeLabel = "Close",
  modalStyle = globalStyles.modalContent,
  containerStyle = globalStyles.modalContainer,
  buttonStyle = globalStyles.halfWidth,
  visible,
  setVisible,
  onClose,
}) => {

  // close the modal
  const handleClose = () => {
    setVisible(false);
    if (onClose) onClose();
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={handleClose}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={containerStyle}>
          <View style={modalStyle}>
            <HeaderComponent
              text={title}
              style={{ color: colors.black, marginBottom: 10 }}
            />

            <View>{children}</View>

            <CircularButton
              text={closeLabel}
              onPress={handleClose}
              style={buttonStyle}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ModalBoxComponent;

import React from 'react';
import { Button } from 'react-native-paper';
import { globalStyles } from '../../styles/globalStyles';

// Custom Primary Button (React native paper)
const PrimaryButton = ({text, onPress, style, ...props}) => {
    return (
        <Button
            mode="contained"
            onPress={onPress}
            style={[globalStyles.buttonPrimary, style]}
            labelStyle={globalStyles.textButton}
            icon={props.icon}
            {...props}
        >
            {text}
        </Button>
    );
};

export default PrimaryButton;
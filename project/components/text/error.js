import * as React from 'react';
import { Text } from 'react-native-paper';
import { globalStyles } from '../../styles/globalStyles';

// Error Text Component (React Native Paper)
const ErrorComponent = ({text, style}) => {
    return (
        <Text style={[globalStyles.textError, style]}>
            {text}
        </Text>
    );
};

export default ErrorComponent;
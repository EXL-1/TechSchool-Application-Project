import * as React from 'react';
import { Text } from 'react-native-paper';
import { globalStyles } from '../../styles/globalStyles';

// Default Text Component (React Native Paper)
const DefaultTextComponent = ({text, style}) => {
    return (
        <Text style={[globalStyles.textDefault, style]}>
            {text}
        </Text>
    );
};

export default DefaultTextComponent;
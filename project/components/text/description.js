import * as React from 'react';
import { Text } from 'react-native-paper';
import { globalStyles } from '../../styles/globalStyles';

// Description Text Component (React Native Paper)
const DescriptionComponent = ({text, style}) => {
    return (
        <Text style={[globalStyles.textDescription, style]}>
            {text}
        </Text>
    );
};

export default DescriptionComponent;
import * as React from 'react';
import { Text } from 'react-native-paper';
import { globalStyles } from '../../styles/globalStyles';

// Title Text Component (React Native Paper)
const TitleComponent = ({text, style}) => {
    return (
        <Text style={[globalStyles.textTitle, style]}>
            {text}
        </Text>
    );
};

export default TitleComponent;
import * as React from 'react';
import { Text } from 'react-native-paper';
import { globalStyles } from '../../styles/globalStyles';

// Subtitle Text Component (React Native Paper)
const SubTitleComponent = ({text, style}) => {
    return (
        <Text style={[globalStyles.textSubTitle, style]}>
            {text}
        </Text>
    );
};

export default SubTitleComponent;
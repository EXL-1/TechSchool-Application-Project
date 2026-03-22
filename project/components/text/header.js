import * as React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import { globalStyles } from '../../styles/globalStyles';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../../styles/colors';

// Header Text Component (React Native Paper) with optional info icon
const HeaderComponent = ({text, style, infoIcon, onInfoPress}) => {
    return (
        <View style={[globalStyles.rowContainer, globalStyles.centerAligned]}>
        <Text style={[globalStyles.textHeader, style]}>
            {text}
        </Text>
        {infoIcon && (
        <TouchableOpacity onPress={onInfoPress} style={[{ marginLeft: 5, marginBottom: 18 }]}>
          <MaterialIcons name="info-outline" size={25} color={colors.white} />
        </TouchableOpacity>
      )}
        </View>
    );
};

export default HeaderComponent;
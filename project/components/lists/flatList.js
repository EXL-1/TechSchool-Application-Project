import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { DefaultTextComponent } from '../text/defaultText';
import { globalStyles } from '../../styles/globalStyles';

// Custom FlatList Component (not used)
const FlatListComponent = ({
  data,
  renderItem,
  keyExtractor,
  ListEmptyComponent,
  style,
}) => {
  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={ListEmptyComponent || <DefaultTextComponent text={"No items found"} style={globalStyles.centeredText}/>}
      contentContainerStyle={[globalStyles.centerAligned, style]}
    />
  );
};

export default FlatListComponent;
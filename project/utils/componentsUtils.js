import React from 'react';
import { View } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { CardComponent, PrimaryButton } from '../components/ComponentExports';

// This function is used to render a card section with a title, description and buttons
export const renderCardSection = (title, description, buttons, style) => (
    <CardComponent
      title={title}
      description={description}
      children={
        <View>
          {buttons.map((button, index) => (
            <PrimaryButton
              key={index}
              text={button.text}
              onPress={button.onPress}
              style={globalStyles.buttonWideStyle}
            />
          ))}
        </View>
      }
      style={style}
    />
  );

  // This function is used to format a date
  export const formatDate = (data) => {
    const date = new Date(data);
    return date.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };
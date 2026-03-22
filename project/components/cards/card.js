import React from "react";
import { View } from "react-native";
import  TitleComponent  from "../text/title";
import  DescriptionComponent  from "../text/description";
import  SubTitleComponent  from "../text/subTitle";
import { globalStyles } from "../../styles/globalStyles";

// Custom Card Component 
const CardComponent = ({ title, subTitle, description, children, style, subTitleStyle }) => {
  return (
    <View style={[globalStyles.itemContainer, style]}>
      {title && <TitleComponent text={title} style={{ marginBottom: 5}} />}
      {subTitle && <SubTitleComponent text={subTitle} style={[{ marginBottom: 5 }, subTitleStyle]} />}
      {description && (
        <DescriptionComponent
          text={description}
        />
      )}
      {children}
    </View>
  );
};

export default CardComponent;
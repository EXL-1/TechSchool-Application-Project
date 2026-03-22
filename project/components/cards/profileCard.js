import React from "react";
import { View } from "react-native";
import TitleComponent from "../text/title";
import  SubTitleComponent  from "../text/subTitle";
import { MaterialIcons } from "@expo/vector-icons";
import DescriptionComponent from "../text/description";
import { globalStyles } from "../../styles/globalStyles";
import { colors } from "../../styles/colors";

// Custom Profile Card Component
const ProfileCard = ({ title, name, email, style, children }) => {
  return (
    <View style={[globalStyles.itemContainer, style]}>
      <TitleComponent text={title} style={{ marginBottom: 5}}/>
      <DescriptionComponent text={name} style={{ marginBottom: 5}} />
      <DescriptionComponent text={email} />
      {children}
    </View>
  );
};

// Profile Icon Attempted 

/*
<View style={[globalStyles.itemContainer, style]}>
  <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10 }}>
  <View style={[{ backgroundColor: colors.primary, borderRadius: 2, padding: 2 }]}>
  {iconName && <MaterialIcons name={iconName} size={20} color={colors.white}/>}
  </View>
  <TitleComponent text={title} style={{ marginLeft: 10 }}/>
  </View>
  <DescriptionComponent text={name} style={{ marginBottom: 5,  }} />
  <DescriptionComponent text={email} />
  {children}
    </View>
*/

export default ProfileCard;

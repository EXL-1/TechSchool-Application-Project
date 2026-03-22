import React, { useState, useEffect } from "react";
import { View } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import PrimaryButton from "../buttons/primaryButton";
import { globalStyles } from "../../styles/globalStyles";
import { colors } from "../../styles/colors";

// Reusable Date Picker Button (Date Time Picker)
const DatePickerButton = ({
  initialDate,
  onDateChange,
  textLabel = "Date",
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(initialDate || new Date());

  // Update the selected date if the initial date changes
  useEffect(() => {
    if (initialDate) {
      setSelectedDate(initialDate);
    }
  }, [initialDate]);

  const handleDateChange = (event, date) => {
    setShowPicker(false);

    if (date) {
      setSelectedDate(date);
      onDateChange(date);
    }
  };

  return (
    <View>
      <PrimaryButton
        text={`${textLabel}: ${selectedDate.toDateString()}`}
        onPress={() => setShowPicker(true)}
        style={[
          globalStyles.buttonWideStyle,
          { marginBottom: 10, backgroundColor: colors.transparentGrey },
        ]}
      />
      <View style={globalStyles.centerAligned}>
        {showPicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="compact"
            onChange={handleDateChange}
          />
        )}
      </View>
    </View>
  );
};

export default DatePickerButton;

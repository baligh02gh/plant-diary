import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { Colors } from "../constants/colors";
import { fonts } from "../constants/typography";
import { useColors } from "../hooks/useColors";

type FormFieldProps = TextInputProps & {
  label: string;
};

export default function FormField({ label, ...inputProps }: FormFieldProps) {
  const colors = useColors();
  const styles = createStyles(colors);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor={colors.textMuted}
        {...inputProps}
      />
    </View>
  );
}

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    wrapper: { marginTop: 16 },
    label: {
      fontFamily: fonts.semibold,
      fontSize: 15,
      color: colors.text,
      marginBottom: 6,
    },
    input: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontFamily: fonts.regular,
      fontSize: 16,
      color: colors.text,
    },
  });
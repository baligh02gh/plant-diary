import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";
import { useColorScheme } from "react-native";
import { Colors, darkColors, lightColors } from "../constants/colors";

const THEME_KEY = "theme";

type Mode = "light" | "dark";

type ThemeContextType = {
  colors: Colors;
  isDark: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState<Mode>(
    systemScheme === "dark" ? "dark" : "light"
  );

  // Use the saved choice, if there is one
  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY)
      .then((saved) => {
        if (saved === "light" || saved === "dark") {
          setMode(saved);
        }
      })
      .catch((error) => console.warn("Could not load the theme", error));
  }, []);

  const toggleTheme = () => {
    const next: Mode = mode === "dark" ? "light" : "dark";
    setMode(next);
    AsyncStorage.setItem(THEME_KEY, next).catch((error) =>
      console.warn("Could not save the theme", error)
    );
  };

  const isDark = mode === "dark";

  return (
    <ThemeContext.Provider
      value={{ colors: isDark ? darkColors : lightColors, isDark, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside a ThemeProvider");
  }
  return context;
}
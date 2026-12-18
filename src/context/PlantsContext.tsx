import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Plant } from "../types/plant";

const STORAGE_KEY = "plants";

type PlantsContextType = {
  plants: Plant[];
  loading: boolean;
  addPlant: (plant: Plant) => void;
  removePlant: (id: string) => void;
  waterPlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextType | undefined>(undefined);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);

  // Load the saved plants once, when the app starts
  useEffect(() => {
    const loadPlants = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setPlants(JSON.parse(saved));
        }
      } catch (error) {
        console.warn("Could not load the plants", error);
      } finally {
        setLoading(false);
      }
    };
    loadPlants();
  }, []);

  // Save the plants every time the list changes
  useEffect(() => {
    if (loading) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(plants)).catch((error) =>
      console.warn("Could not save the plants", error)
    );
  }, [plants, loading]);

  const addPlant = (plant: Plant) => {
    setPlants((previous) => [...previous, plant]);
  };

  const removePlant = (id: string) => {
    setPlants((previous) => previous.filter((p) => p.id !== id));
  };

    const waterPlant = (id: string) => {
    setPlants((previous) =>
      previous.map((p) => (p.id === id ? { ...p, lastWatered: Date.now() } : p))
    );
  };
  return (
    <PlantsContext.Provider value={{ plants, loading, addPlant, removePlant , waterPlant }}>
      {children}
    </PlantsContext.Provider>
  );
}

export function usePlants() {
  const context = useContext(PlantsContext);
  if (!context) {
    throw new Error("usePlants must be used inside a PlantsProvider");
  }
  return context;
}
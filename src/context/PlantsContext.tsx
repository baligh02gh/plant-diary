import { createContext, ReactNode, useContext, useState } from "react";
import { Plant } from "../types/plant";

type PlantsContextType = {
  plants: Plant[];
  addPlant: (plant: Plant) => void;
  removePlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextType | undefined>(undefined);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);

  const addPlant = (plant: Plant) => {
    setPlants((previous) => [...previous, plant]);
  };

  const removePlant = (id: string) => {
    setPlants((previous) => previous.filter((p) => p.id !== id));
  };

  return (
    <PlantsContext.Provider value={{ plants, addPlant, removePlant }}>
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
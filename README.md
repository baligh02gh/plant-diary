# Plant Diary

A mobile app to keep track of your plants: their photo, their place and the date of their last watering. Built with Expo and React Native for the Mobile Development final project (EPI Digital School, Sousse, 2026-2027).

**Authors:** YOUR NAME

## Features

- List of plants with photo, name and place, and a "Needs water" label when it is time to water
- Message when the list is empty
- Add a plant with name, place, watering frequency and a photo taken with the camera (or chosen from the gallery)
- Form validation with clear messages for empty fields
- Camera permission refusal handled with a message (the app keeps working)
- Plant page with all the details, a "Watered today" button, Share and Remove (with confirmation)
- Data saved on the phone with AsyncStorage and loaded at start, with a loading message
- Photos copied to permanent storage so they do not disappear

## Screenshots

| My plants | Add a plant | Plant page |
|-----------|-------------|------------|
| ![List](screenshots/list.png) | ![Add](screenshots/add.png) | ![Plant](screenshots/plant.png) |

## Video demonstration

[Watch the demo (2-3 minutes)](PASTE-THE-LINK-HERE)

## Technologies

- Expo and React Native with TypeScript
- Expo Router (file-based navigation, dynamic route `plant/[id]`)
- React Context for shared data (add, remove, water)
- AsyncStorage for saving data
- expo-image-picker (camera and gallery) and expo-file-system

## Installation

1. Install [Node.js](https://nodejs.org) and the **Expo Go** app on your phone.
2. Clone the repository:
   ```bash
   git clone https://github.com/baligh02gh/plant-diary.git
   cd plant-diary
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the app:
   ```bash
   npx expo start
   ```
5. Scan the QR code with Expo Go (the phone and the computer must be on the same Wi-Fi).

## Project structure

- `src/app`: screens (`index.tsx`, `add.tsx`, `plant/[id].tsx`) and navigation (`_layout.tsx`)
- `src/context`: `PlantsContext.tsx` (shared data and saving)
- `src/components`: `PlantCard.tsx`
- `src/utils`: watering calculations and photo saving
- `src/types`: the `Plant` type
$
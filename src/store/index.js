import { create } from "zustand";

const useMacbookStore = create((set) => ({
  color: "#2e2c2e",
  setColor: (newColor) => set({ color: newColor }),
  scale: 0.08,
  setScale: (newScale) => set({ scale: newScale }),
  position: [0, -1.5, 0],
  texture: null,
  setTexture: (newTexture) => set({ texture: newTexture }),
  setPosition: (newPosition) => set({ position: newPosition }),
  rotation: [0, 0, 0],
  setRotation: (newRotation) => set({ rotation: newRotation }),
  isMacbookOpen: false,
  toggleMacbook: () =>
    set((state) => ({ isMacbookOpen: !state.isMacbookOpen })),
  reset: () =>
    set({
      color: "#2e2c2e",
      scale: 0.08,
      texture: null,
      position: [0, -1.5, 0],
      rotation: [0, 0, 0],
      isMacbookOpen: false,
    }),
}));

export default useMacbookStore;

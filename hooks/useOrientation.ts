import { useState, useEffect } from "react";
import { Dimensions } from "react-native";

type Orientation = "PORTRAIT" | "LANDSCAPE";

export function useOrientation(): Orientation {
  const getOrientation = (): Orientation => {
    const { width, height } = Dimensions.get("window");
    return width >= height ? "LANDSCAPE" : "PORTRAIT";
  };

  const [orientation, setOrientation] = useState<Orientation>(getOrientation());

  useEffect(() => {
    const subscription = Dimensions.addEventListener("change", ({ window }) => {
      setOrientation(window.width >= window.height ? "LANDSCAPE" : "PORTRAIT");
    });

    return () => subscription?.remove();
  }, []);

  return orientation;
}
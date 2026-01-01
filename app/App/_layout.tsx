import { Stack } from "expo-router";

export const unstable_settings = {
  initialRouteName: "Root",
};

export default function AppLayout() {
  return (
    <Stack
      initialRouteName="Root"
      screenOptions={{ headerShown: false, animation: "fade" }}
    >
      <Stack.Screen name="Root/index" />
      <Stack.Screen name="Ticket" options={{ animation: "slide_from_right" }} />
    </Stack>
  );
}
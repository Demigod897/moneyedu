import { Stack } from 'expo-router';

/** Auth screens render full-bleed with no header (see sign-in). */
export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}

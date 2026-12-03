import { Stack } from 'expo-router';
import { colors } from '../../constants/colors';

export default function MateriaLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '800' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="nova" options={{ title: 'Nova matéria' }} />
      <Stack.Screen name="[id]" options={{ title: 'Editar matéria' }} />
    </Stack>
  );
}

import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider, useAuth } from '../contexts/AuthContext';

function Guarda() {
  const { user, carregando } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  const grupo = segments[0] as string | undefined;
  const naAreaPublica = grupo === '(auth)';
  const naAreaPrivada = grupo === '(tabs)' || grupo === 'materia';

  useEffect(() => {
    if (carregando) return;

    // SÃ³ redireciona quando estÃ¡ em uma Ã¡rea privada sem estar logado,
    // ou em uma Ã¡rea pÃºblica jÃ¡ logado. Telas fora dos grupos nÃ£o sÃ£o mexidas.
    if (!user && naAreaPrivada) router.replace('/login');
    if (user && naAreaPublica) router.replace('/home');
  }, [user, carregando, naAreaPublica, naAreaPrivada]);

  if (carregando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <Guarda />
    </AuthProvider>
  );
}

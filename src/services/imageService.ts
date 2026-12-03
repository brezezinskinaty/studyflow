import * as ImagePicker from 'expo-image-picker';
import { Directory, File, Paths } from 'expo-file-system';

// Copia a imagem escolhida para a pasta do app, para ela não sumir do cache.
function salvarLocalmente(uriOrigem: string): string {
  const pasta = new Directory(Paths.document, 'fotos');
  if (!pasta.exists) pasta.create();
  const extensao = uriOrigem.split('.').pop()?.split('?')[0] || 'jpg';
  const destino = new File(pasta, `${Date.now()}.${extensao}`);
  new File(uriOrigem).copy(destino);
  return destino.uri;
}

export async function tirarFoto(): Promise<string | null> {
  const perm = await ImagePicker.requestCameraPermissionsAsync();
  if (!perm.granted) throw new Error('PERMISSAO_CAMERA');
  const res = await ImagePicker.launchCameraAsync({ quality: 0.7 });
  if (res.canceled) return null;
  return salvarLocalmente(res.assets[0].uri);
}

export async function escolherDaGaleria(): Promise<string | null> {
  const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) throw new Error('PERMISSAO_GALERIA');
  const res = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality: 0.7,
  });
  if (res.canceled) return null;
  return salvarLocalmente(res.assets[0].uri);
}

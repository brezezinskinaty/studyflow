import { useLocalSearchParams } from 'expo-router';
import MateriaFormScreen from '../../screens/MateriaFormScreen';

export default function EditarMateria() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <MateriaFormScreen id={id} />;
}

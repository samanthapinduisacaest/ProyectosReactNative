import { View, Text,Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <View>
        <Text>BIENVENIDO AL COLEGIO TECNICO SALESIANO</Text>
       <Text>Menú principal</Text>
      <Button title="Oferta académica"
        onPress={() => Alert.alert('Oferta académica', 'Aquí estarán tus cursos')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Aquí estarán tus tareas')} />
      <Button title="Contactos"
        onPress={() => Alert.alert('Contactos', 'Aquí estará los contactos principales')} />
      </View>
    </View>
  );
}
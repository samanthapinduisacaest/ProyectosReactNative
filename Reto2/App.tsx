import { View, Text,Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <View>
        <Text>MI AGENDA</Text>
       <Text>ABIGAIL PINDUISACA</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Clases', 'Aquí estarán tus cursos')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Aquí estarán tus tareas')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Aquí estará los recordatorios principales')} />
      </View>
    </View>
  );
}
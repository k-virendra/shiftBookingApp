import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ShiftProvider } from './src/context/ShiftContext';
import { AvailableShifts } from './src/screens/AvailableShifts';
import { MyShifts } from './src/screens/MyShifts';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <ShiftProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'My Shifts') {
                iconName = focused ? 'calendar' : 'calendar-outline';
              } else if (route.name === 'Available Shifts') {
                iconName = focused ? 'list' : 'list-outline';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: 'gray',
            headerStyle: { backgroundColor: '#fff' },
          })}
        >
          <Tab.Screen name="My Shifts" component={MyShifts} />
          <Tab.Screen name="Available Shifts" component={AvailableShifts} />
        </Tab.Navigator>
      </NavigationContainer>
    </ShiftProvider>
  );
}
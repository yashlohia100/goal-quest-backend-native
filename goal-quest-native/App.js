import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import IconButton from './components/ui/IconButton';
import { Colors } from './constants/styles';
import AuthProvider from './contexts/authContext/AuthProvider';
import { useAuth } from './contexts/authContext/useAuth';
import GoalsProvider from './contexts/goalsContext/GoalsProvider';
import AllGoals from './screens/AllGoals';
import LoginScreen from './screens/LoginScreen';
import ManageGoal from './screens/ManageGoal';
import RecentGoals from './screens/RecentGoals';
import SignupScreen from './screens/SignupScreen';

SplashScreen.preventAutoHideAsync();

const Stack = createNativeStackNavigator();

const BottomTab = createBottomTabNavigator();

function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: Colors.primary50,
        contentStyle: { backgroundColor: Colors.primary100 },
      }}
    >
      <Stack.Screen
        name="LoginScreen"
        component={LoginScreen}
        options={{ title: 'Login' }}
      />
      <Stack.Screen
        name="SignupScreen"
        component={SignupScreen}
        options={{ title: 'Signup' }}
      />
    </Stack.Navigator>
  );
}

function GoalsOverview() {
  return (
    <BottomTab.Navigator
      screenOptions={({ navigation }) => ({
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: Colors.primary50,
        sceneStyle: { backgroundColor: Colors.primary100 },
        headerRight: ({ tintColor }) => (
          <IconButton
            icon="add"
            color={tintColor}
            size={24}
            onPress={() => navigation.navigate('ManageGoal')}
          />
        ),
        tabBarActiveBackgroundColor: Colors.primary200,
        tabBarInactiveBackgroundColor: Colors.primary100,
      })}
    >
      <BottomTab.Screen
        name="RecentGoals"
        component={RecentGoals}
        options={{
          title: 'Recent Goals',
          tabBarLabel: 'Recent',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="hourglass" color={color} size={size} />
          ),
        }}
      />
      <BottomTab.Screen
        name="AllGoals"
        component={AllGoals}
        options={{
          title: 'All Goals',
          tabBarLabel: 'All',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" color={color} size={size} />
          ),
        }}
      />
    </BottomTab.Navigator>
  );
}

function MainStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: Colors.primary50,
        contentStyle: { backgroundColor: Colors.primary100 },
      }}
    >
      <Stack.Screen
        name="GoalsOverview"
        component={GoalsOverview}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="ManageGoal" component={ManageGoal} />
    </Stack.Navigator>
  );
}

function Navigation() {
  const { isLoading, authUser } = useAuth();

  if (isLoading) return null;

  function hideSplashScreenHandler() {
    SplashScreen.hide();
  }

  return (
    <NavigationContainer onReady={hideSplashScreenHandler}>
      {authUser ? (
        <GoalsProvider>
          <MainStack />
        </GoalsProvider>
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <>
      <AuthProvider>
        <Navigation />
      </AuthProvider>

      <StatusBar style="light" />
    </>
  );
}

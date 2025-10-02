import { createNativeStackNavigator }  from '@react-navigation/native-stack'
import { createDrawerNavigator } from '@react-navigation/drawer';
import welcome from '../pages/welcome'
import login from '../pages/login'
import home from '../pages/home'

const Drawer = createDrawerNavigator();

const Stack = createNativeStackNavigator();

export default function Routes(){
  return(
     <Drawer.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2196F3',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Drawer.Screen
          name="Home"
          component={home}
          options={{
            title: 'Home',
            drawerLabel: 'Home',
          }}
        />
      </Drawer.Navigator>
  )
}
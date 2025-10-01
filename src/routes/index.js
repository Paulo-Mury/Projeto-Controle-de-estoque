import { createNativeStackNavigator }  from '@react-navigation/native-stack'

import welcome from '../pages/welcome'
import login from '../pages/login'
import home from '../pages/home'

const Stack = createNativeStackNavigator();

export default function Routes(){
  return(
    <Stack.Navigator>
    <Stack.Screen
      name="welcome"
      component={welcome}
      options={{ headerShown: false}}
    />
    <Stack.Screen
      name="login"
      component={login}
      options={{ headerShown: false}}
    />
    <Stack.Screen
      name="home"
      component={home}
      options={{ headerShown: false}}
    />
    </Stack.Navigator>
  )
}
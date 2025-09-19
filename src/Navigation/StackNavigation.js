import { createStackNavigator } from '@react-navigation/stack';
import{Home} from '../Screens/Screen_Home';
import{Login} from'../Screens/Screen_Login';
import{Start} from '../Screens/Screen_Start';
import { Component } from 'react';

const Stack = createStackNavigator();
<Stack.Navigator initialRouteName='Start'>
    <Stack.Screen name ="Start" Component={Screen_Start}/>
    <Stack.Screen name ="Login" component={Screen_Login}/>
    <Stack.Screen name ="Home" Component={Screen_Home}/>
    
</Stack.Navigator>;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#2ED982'
    }
});

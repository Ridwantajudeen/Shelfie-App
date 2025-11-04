import { StatusBar } from 'react-native'

import {Stack } from 'expo-router'
import {useUser} from '../../hooks/useUser'
import GuestOnly from '../../auth/GuestOnly'

export default function AuthLayout() {
 const {user} =useUser()
 console.log(user)
    
  return (
    <GuestOnly>
    <StatusBar value="auto"/>
    
       <Stack screenOptions={{headerShown: false, animation:"none"}}/>
        </GuestOnly>
        
     
  )
}
// adding _layout to our project makes it default homepage layout, so adding slot will render all other pages inside the layout and when we move from one page to another the design or pages on _layout the same on the pages all throughout the app
//adding stack does the same thing as slot but also adds a back button on the top left corner of the screen to go back to the previous screen



import { StatusBar, StyleSheet, Text, View, useColorScheme } from 'react-native'
import React from 'react'
import {Stack } from 'expo-router'
import {Colors}  from "../constants/Colors"
import { UserProvider } from '../context/userContext';
import { BooksProvider } from '../context/BooksContext';

export default function RootLayout() {
  //we are using below for our light and dark mode settings
    const colorScheme = useColorScheme();
   
    const theme = Colors[colorScheme] ?? Colors.light
    
  return (
    <UserProvider>
      <BooksProvider>
    <StatusBar value="auto"/>
    <Stack screenOptions={{
        headerStyle: { backgroundColor: theme.navBackground },
        headerTintColor: theme.title, //we are using all these theme values because we already specified them in constants/Colors.js
          }}
        >
          <Stack.Screen name="(auth)" options={{headerShown:false}}/> 
          <Stack.Screen name="(dashboard)" options={{headerShown:false}}/> 
          <Stack.Screen name="index" options={{title:'Home'}}/> 
          {/* we can also make the header disappear if we dont want it like we did above */}
          {/* normally, the the title of a page is supposed to be inhenrited from th file name but Stack.Screen gives us the oppourtunity to customize it */}
          <Stack.Screen name="about" options={{title:'About Us',  headerShown: false}}/>
        </Stack> 
        </BooksProvider>
        </UserProvider>
        
     
  )
}
// adding _layout to our project makes it default homepage layout, so adding slot will render all other pages inside the layout and when we move from one page to another the design or pages on _layout the same on the pages all throughout the app
//adding stack does the same thing as slot but also adds a back button on the top left corner of the screen to go back to the previous screen


const styles = StyleSheet.create({})
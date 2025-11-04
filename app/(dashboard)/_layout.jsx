import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import { Colors } from "../../constants/Colors";
import {Ionicons} from '@expo/vector-icons'
import UserOnly from "../../auth/UserOnly";



export default function DasboardLayout() {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light
  return (
    <UserOnly>
        <Tabs
         screenOptions={{headerShown:false, tabBarStyle:{backgroundColor: theme.navBackground,
          paddingTop: 10,
          height:90
         },
        tabBarActiveTintColor: theme.iconColorFocused, 
        tabBarInactiveColor: theme.iconColor
        }}
         >
          <Tabs.Screen 
          name="profile" options={{title:'Profile', tabBarIcon:({focused})=>(
            <Ionicons
            size={24}
            name={focused ? "person" : "person-outline"}
            color={focused ? theme.iconColorFocused : theme.iconColor }
            />
          )}}/>
          <Tabs.Screen 
          name="books" options={{title:'Books', tabBarIcon:({focused})=>(
            <Ionicons
            size={24}
            name={focused ? "book" : "book-outline"}
            color={focused ? theme.iconColorFocused : theme.iconColor }
            />
          )}}/>
          <Tabs.Screen 
          name="create" options={{title:'Create', tabBarIcon:({focused})=>(
            <Ionicons
            size={24}
            name={focused ? "create" : "create-outline"}
            color={focused ? theme.iconColorFocused : theme.iconColor }
            />
          )}}/>
          <Tabs.Screen 
          name="books/[id]" 
          options={{href: null}}/>
         </Tabs>
         </UserOnly>
     
  )
}
// adding _layout to our project makes it default homepage layout, so adding slot will render all other pages inside the layout and when we move from one page to another the design or pages on _layout the same on the pages all throughout the app
//adding stack does the same thing as slot but also adds a back button on the top left corner of the screen to go back to the previous screen



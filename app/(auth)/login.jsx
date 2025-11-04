import { StyleSheet, Pressable, Text, Keyboard, TouchableWithoutFeedback} from 'react-native'
import { Link } from 'expo-router'
import { Colors } from '../../constants/Colors'
import { useState } from 'react'
import {useUser} from '../../hooks/useUser'

import React from 'react'

// Themed components
import Spacer from '../../components/Spacer'
import ThemedText from '../../components/ThemedText'
import ThemedView from '../../components/ThemedView'

import ThemedButton from '../../components/ThemedButton'

import ThemedTextInput from '../../components/ThemedTextInput'


const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null) // to hold error messages
    const {login} =useUser()
   
    const {user} = useUser()

    const handleSubmit = async () => {
      setError(null) //we want to reset the error messages on every submit'
        try{
        await login(email, password)
        
      } catch (error) {
        setError(error.message)
      }
        console.log('login form submitted', email, password)
    }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ThemedView style={styles.container}>
      <Spacer/>
      <ThemedText title={true} style={styles.title}> Login to your account</ThemedText>
      <ThemedTextInput
      style={{width:'88%', margunBottom: 20}}
      placeholder='Email'
      keyboardType='email-address'
       onChangeText = {setEmail}

      />
      <Spacer/>
      <ThemedTextInput
      style={{width:'88%', margunBottom: 20}}
      placeholder='Password'
      
       onChangeText = {setPassword}
       secureTextEntry={true}

      />
      

     <ThemedButton onPress={handleSubmit}>
        <Text style={{color:'#f2f2f2'}}>Login</Text>
     </ThemedButton>


<Spacer/>
 <Link href="/profile" style={styles.link}><ThemedText>Profile page</ThemedText></Link>
<Spacer/>
{error && <Text style = {styles.error}>{error}</Text>}
{/* the above means it will only render is error is noy null, as in we have error */}

      <Spacer height={100}/>
      <Link href='/register'><ThemedText style={{ textAlign:'center'}}>Register Instead</ThemedText></Link>
     
    </ThemedView>
    </TouchableWithoutFeedback>
  )
}

export default Login

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: {
        textAlign:"center",
        fontSize: 18,
        marginBottom:30,
    },
    btn: {
        backgroundColor: Colors.primary,
        padding:15,
        borderRadius:5,
    },
    pressed:{
        opacity:0.8
    },
    error: {
    color: Colors.warning,
    padding: 10,
    backgroundColor: '#f5c1c8',
    borderColor: Colors.warning,
    borderWidth: 1,
    borderRadius: 6,
    marginHorizontal: 10,
  }
})
import {Image, useColorScheme} from 'react-native'
import LightLogo from '../assets/img/favicon.png'
import DarkLogo from '../assets/favicon.png'

const ThemedLogo = ({ ...props}) => {
    const coloScheme = useColorScheme()
    const logo = coloScheme === "dark" ? DarkLogo : LightLogo 

    return (
        <Image source = {logo}/>
    )
}
export default ThemedLogo
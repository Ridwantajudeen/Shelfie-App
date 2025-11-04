import { useRouter } from "expo-router"
import { useUser } from "../hooks/useUser"
import { useEffect } from "react"
import { Text } from "react-native"
import ThemedLoader from "../components/ThemedLoader"

const GuestOnly = ({ children }) => {
  const { user, loading } = useUser()
  const router = useRouter()

  useEffect(() => {
    // When done loading and user exists, redirect to home/profile
    if (!loading && user) {
      router.replace("/profile") // or "/home"
    }
  }, [user, loading])

  //  While still checking session, show loader
  if (loading) {
    return <ThemedLoader/>
  }

  //  If user is not logged in, allow access
  return children
}

export default GuestOnly

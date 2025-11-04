import { useRouter } from "expo-router"
import { useUser } from "../hooks/useUser"
import { useEffect } from "react"
import { Text } from "react-native"
import ThemedLoader from "../components/ThemedLoader"

const UserOnly = ({ children }) => {
  const { user, loading } = useUser()
  const router = useRouter()

  useEffect(() => {

    if (!loading && !user) {// this only  redirect AFTER loading completes
      router.replace("/login")
    }
  }, [user, loading])

  
  if (loading) {
    return <ThemedLoader/>// While checking auth, show loading
  }

  // If user is logged in, show the protected screen
  return children
}

export default UserOnly

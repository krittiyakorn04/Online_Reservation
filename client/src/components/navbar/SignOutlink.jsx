import { SignOutButton } from "@clerk/clerk-react"
import { useToast } from "@/hooks/use-toast"

const SignOutlink = () => {
  const { toast } = useToast()

  const handleLogout = ()=>{
    toast({description:'Logout Succassfully!!!'})
  }


  return (
    <SignOutButton redirectUrl="/">
      <button onClick={handleLogout}>Logout</button>
    </SignOutButton>
  )
}
export default SignOutlink
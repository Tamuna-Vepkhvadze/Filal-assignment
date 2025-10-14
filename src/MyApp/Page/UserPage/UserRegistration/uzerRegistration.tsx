import GoogleSignIn from "../../../Service/ReactQuery/mutation/GoogleSignIn"
import RegistrationForm from "./RegistrationForm"


const UzerRegistration = () => {
  return (
    <div>
      <h1>Register with Google</h1>
      <GoogleSignIn />
      <RegistrationForm/>
    </div>
  )
}

export default UzerRegistration
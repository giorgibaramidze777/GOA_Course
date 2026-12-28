import { useParams } from "react-router-dom"

function City() {
   
    const { city } = useParams()
   
    return (
    <>
     <h1>Welcome to {city}!</h1>
    </>
   )  
}

export default City
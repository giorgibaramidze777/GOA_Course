import { useParams } from "react-router-dom"

function Student() {
   
    const { studentId } = useParams()
    const { studentName } = useParams()
   
    function func() {
        console.log(studentId, studentName)
    }
    return (
    <>
     <button onClick={func()}>show info</button>
    </>
   )  
}

export default Student
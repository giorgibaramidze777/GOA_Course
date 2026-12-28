import { useParams } from "react-router-dom"

function Product() {
   
    const { Product } = useParams()
   
    return (
    <>
     <h1>Product ID: {Product}</h1>
    </>
   )  
}

export default Product
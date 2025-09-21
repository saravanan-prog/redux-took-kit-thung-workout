import axios from 'axios'
import { useContext, useEffect, useState } from 'react'
import dummyProducts from '../../core/dummyApi/dummyproductList.json'

import { Link, useNavigate, useParams} from 'react-router-dom'

export default function ProductList(){
  
  const [products,setProducts] = useState(dummyProducts)
  const {id}      = useParams()
  const navigate  = useNavigate()

  useEffect(()=>{
    
     if(id !=null){
        const filterProduct =  products.filter( value => value.id == id )
        setProducts(filterProduct)
     }
  },[id])

  const goToViewProduct = (productId) => {
    navigate(`/productList/${productId}`)
  }
  

    return <div>
        <table border={2}>
           <tr>
               <th> Id </th>
              <th> Product Name </th>
              <th> Product Price </th>
              <th> Product Description </th>
              <th> Actions</th>
           </tr>
           {products.length !=0 && (
              products.map((value,index) => {
                return <tr>
                   <td> {value.id} </td>
                   <td> {value.productName} </td>
                   <td> {value.price} </td>
                   <td> {value.description} </td>
                   <td> <button onClick = { () => goToViewProduct(value.id) }> View Product </button> </td>
                </tr>
              })
           )}
           
        </table>
         
    </div>
   

}
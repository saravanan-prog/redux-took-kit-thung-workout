import { createContext } from "react";
import ProductList from "./ProductList";
import dummyProducts from '../../core/dummyApi/dummyproductList.json'

const ProductContext = createContext()

export default function ProductListMainPage(){

    

    return <div>
       
        <ProductContext.Provider value ={{'products' :dummyProducts}}>
            <ProductList />
        </ProductContext.Provider>
         
    </div>
}   
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View,Text, FlatList, ListRenderItem } from "react-native";
import {useNavigation} from '@react-navigation/native';
import { RootStackParamList } from "./types/rootStackType.types";
import { useEffect, useState } from "react";
import { Product } from "./types/product.types";
import { mockApi } from "./src/mockApi";

type Props = NativeStackScreenProps<RootStackParamList,'ProductList'>
export function ProductList({route}:Props){
const [products,setProducts] = useState<Product[]>([])
useEffect(()=>{
    const fetchProduct = async() =>{
        try{
            const res = await mockApi.fetchProducts({category:route.params.id})
            setProducts(res.data)
        }
        catch{
            console.log("unable to fetchProducts")
        }
    }
    fetchProduct()
},[route.params.id])
const renderItem :ListRenderItem<Product> =({item})=>{
    return(
        <Text>{item.title}</Text>
    )
}
    return(
        <View style ={{flex:1,justifyContent:'center',alignItems:'center'}}>
           <FlatList 
           data={products}
           renderItem={renderItem}
           keyExtractor={(item) => item.id}
           />

        </View>
    )
}
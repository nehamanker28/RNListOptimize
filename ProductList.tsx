import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ActivityIndicator, View, Text, FlatList, ListRenderItem, Image, StyleSheet } from "react-native";
import { RootStackParamList } from "./types/rootStackType.types";
import { useCallback, useEffect, useRef, useState } from "react";
import { Product } from "./types/product.types";
import { mockApi } from "./src/mockApi";

type Props = NativeStackScreenProps<RootStackParamList,'ProductList'>
export function ProductList({route}:Props){
const [products,setProducts] = useState<Product[]>([])
const [page,setPage] = useState(1)
const [hasMore,setHasMore] = useState(true)
const [loading,setLoading] = useState(false)
const loadingRef = useRef(false)
const requestId = useRef(0)

const fetchPage = useCallback(async (nextPage: number) => {
    if (loadingRef.current && nextPage !== 1) return
    const id = ++requestId.current
    loadingRef.current = true
    setLoading(true)
    try{
        const res = await mockApi.fetchProducts({
            category: route.params.id,
            page: nextPage,
        })
        if (id !== requestId.current) return
        setProducts((prev) => nextPage === 1 ? res.data : [...prev, ...res.data])
        setHasMore(res.hasMore)
        setPage(nextPage)
    }
    catch{
        if (id === requestId.current) console.log("unable to fetchProducts")
    }
    finally{
        if (id === requestId.current) {
            loadingRef.current = false
            setLoading(false)
        }
    }
}, [route.params.id])

useEffect(()=>{
    setProducts([])
    setPage(1)
    setHasMore(true)
    fetchPage(1)
},[fetchPage])

const loadMore = () => {
    if (!hasMore || loadingRef.current) return
    fetchPage(page + 1)
}

const renderItem :ListRenderItem<Product> =({item})=>{
    return(
        <View style={styles.card}>
            <Image source={{uri:item.thumbnail}} style={styles.thumbnail} />
            <View style={styles.details}>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <View style={styles.metaRow}>
                    <Text style={styles.rating}>{item.rating.toFixed(1)} ★</Text>
                    <Text style={item.stock > 0 ? styles.stock : styles.outOfStock}>
                        {item.stock > 0 ? `${item.stock} in stock` : "Out of stock"}
                    </Text>
                </View>
            </View>
        </View>
    )
}
    return(
        <View style={styles.screen}>
           <FlatList 
           data={products}
           renderItem={renderItem}  
           keyExtractor={(item) => item.id}
           onEndReached={loadMore}
           onEndReachedThreshold={0.4}
           contentContainerStyle={styles.listContent}
           ListFooterComponent={loading ? <ActivityIndicator style={styles.footer} /> : undefined}
           />
        </View>
    )
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#f3f4f6",
    },
    listContent: {
        paddingVertical: 8,
    },
    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        marginHorizontal: 16,
        marginVertical: 6,
        padding: 12,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    thumbnail: {
        width: 88,
        height: 88,
        borderRadius: 8,
        backgroundColor: "#e5e7eb",
    },
    details: {
        flex: 1,
        marginLeft: 12,
    },
    title: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },
    price: {
        marginTop: 6,
        fontSize: 15,
        fontWeight: "700",
        color: "#0f766e",
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 6,
        gap: 12,
    },
    rating: {
        fontSize: 13,
        color: "#b45309",
        fontWeight: "600",
    },
    stock: {
        fontSize: 13,
        color: "#6b7280",
    },
    outOfStock: {
        fontSize: 13,
        color: "#b91c1c",
        fontWeight: "600",
    },
    footer: {
        margin: 16,
    },
})
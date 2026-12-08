import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Button, FlatList, ListRenderItem, Pressable, StyleSheet, Text, View } from 'react-native';
import { mockApi } from './src/mockApi';
import { Category } from './types/Category';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { ProductList } from './ProductList';
import { RootStackParamList } from './types/rootStackType.types';
type Props = NativeStackScreenProps<RootStackParamList,'CategoryPage','ProductList'>

export  function CategoryPage({navigation}:Props) {
  const [categories,setCategories] = useState<Category[]>([])
  
  useEffect(()=>{
    const fetchProducts = async() =>{
      try{
          const data = await mockApi.getCategories();
          setCategories(data)
      }
      catch{
        console.log("error fecthing categories");
      }    
    }
    fetchProducts();
  },[])
  const renderItem : ListRenderItem<Category> = ({item}) => {
    return(
      <Pressable
       onPress={() => navigation.navigate("ProductList",{
        id:item.id,
        name:item.name,
       })}>
      <View style={{padding:20}}>
        <Text>{item.name}</Text>
      </View>
      </Pressable>
    )
  }
  return (
    <View style={styles.container}>
      <FlatList
       data = {categories}
       renderItem={renderItem}
       keyExtractor={(item) => item.name}
       />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const Stack = createNativeStackNavigator<RootStackParamList>();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='CategoryPage'>
        <Stack.Screen name="CategoryPage" component={CategoryPage} />
        <Stack.Screen
          name="ProductList"
          component={ProductList}
          options={({ route }) => ({ title: route.params.name })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
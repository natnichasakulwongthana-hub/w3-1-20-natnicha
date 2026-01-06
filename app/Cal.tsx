import { View, Text,TextInput,Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {
    const router = useRouter()
    const [side, setSide] = useState(0)
    const [area, setArea] = useState(0)

    function CalArea(){
        var result = side * side 
        setArea(result)
    }

  return (
    <SafeAreaView style={{gap:5,justifyContent:"center",flex:1,padding:20,backgroundColor:"pink"}}>
    <View style={{display:"flex",height:"30%",width:"100%" , backgroundColor:"white", padding:20, gap:15,borderRadius:10}}>
      <Text>คำนวนพื้นที่สี่เหลี่ยมจัตุรัส</Text>
      <Text>ขนาดของด้าน : {side}, พื้นที่สี่เหลี่ยมจัตุรัส : {area}</Text>
      <TextInput style={{borderWidth:1}} placeholder='กรอกขนาดของด้าน' onChangeText={(e) => setSide(Number(e))} />
        <Button title='คำนวณ' onPress={() => CalArea()}/>
        <Button title='Back' onPress={() => router.navigate("/")}/>

      
      
    </View>
    </SafeAreaView>
    
  )
}
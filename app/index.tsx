import { View, Text,Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import Cal from './Cal'
import Cal2 from './Cal2'
import { SafeAreaView } from 'react-native-safe-area-context'
export default function index() {

    const router = useRouter()

  return (
    <SafeAreaView style={{gap:5,justifyContent:"center",flex:1,padding:20,backgroundColor:"pink"}}>
    <View style={{display:"flex",height:"25%",width:"100%" , backgroundColor:"white", padding:20, gap:15,borderRadius:10}}>
      <Text style={{fontSize:40}}>โปรแกรมคำนวณ</Text>
      <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจุตรัส' onPress={() => router.navigate("/Cal")}/>
        <Button title='กิโลกรัมเป็นปอนต์' onPress={() => router.navigate("/Cal2")}/>
    </View>
   </SafeAreaView>
  )
}
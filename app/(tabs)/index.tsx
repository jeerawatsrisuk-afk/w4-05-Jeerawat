import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"
import { Button, StyleSheet, Text, TextInput, View } from "react-native"

export default function Home(){
  const [username, setUsername] = useState("")
  const [savedUsename, setSaveUsename] = useState("")

  useEffect(() => {
    loadUsername()
  }, [])
  
async function saveUsename(){
  await AsyncStorage.setItem('username',username)
  setSaveUsename(username)
  setUsername('')
}

async function loadUsername(){
  const value = await AsyncStorage.getItem('username')
  setSaveUsename(value!.toString())
}

  async function removeUsername(){
    await AsyncStorage.removeItem('username')
    setSaveUsename('')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.textTitle}>ผู้ใช้งานปัจจุบัน : </Text>
      <TextInput 
        placeholder="กรอกชื่อผู้ใช้งาน"
        style={styles.input} 
        value={username}
        onChangeText={setUsername}
      />
      <Button title="บันทึก" onPress={saveUsename}/>
      <Button title="ลบ" onPress={removeUsername}/>
    </View>
  )
}

const styles = StyleSheet.create({
  input : {
    borderWidth : 1,
    width: "80%"
  },
  textTitle : {
    fontSize: 18,
    fontWeight : "700"
  },
  container : {
    flex : 1,
    justifyContent : "center",
    alignItems: "center",
    gap: 10
  }
})
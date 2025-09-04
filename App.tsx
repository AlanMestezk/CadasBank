import React, { useState }                                   from 'react';
import { StyleSheet, Text, View, TextInput, Switch, Button } from 'react-native';
import {Picker}                                              from '@react-native-picker/picker';
import Slider                                                from '@react-native-community/slider'; 
import MaterialCommunityIcons                                from '@expo/vector-icons/MaterialCommunityIcons';


interface AppProps{

  age       : string
  name      : string
  isActive  : boolean
  genderList: string[]
  limit: number
}

export default function App() {

  const [age,                       setAge] = useState<string>('')
  const [name,                     setName] = useState<string>('')
  const [data,                     setData] = useState<AppProps>()
  const [limit,                   setLimit] = useState<number>(0)
  const [isActive,             setIsActive] = useState<boolean>(false)
  const [showUser,             setShowUser] = useState<boolean>(false)
  const [genderList,         setGenderList] = useState<string[]>(['masculino', 'feminino'])
  const [selectedGender, setSelectedGender] = useState<string>('masculino');

  const handlerShowData = () => {

    if(name != '' && age != ''){

      let userData = {
        name      : name,
        age       : age,
        isActive  : isActive,
        genderList: [selectedGender],
        limit     : limit
      }
  
      setData(userData)
      setShowUser(true)
  
      alert(`
        Usuário criado >> 
        || Nome: ${userData.name} 
        || Idade: ${userData.age} 
        || Maior de idade: ${userData.isActive ? 'Sim' : 'Não'} 
        || Gênero: ${userData.genderList} 
        || Limite: ${userData.limit.toFixed(0)}
      `)
    }else{
      alert('Primeiro preencha todos os campos!')
    }

  }


  return (
    <View style={styles.container}>

      <View>

        <Text style={styles.text}> 
          Duck <MaterialCommunityIcons name="duck" size={24} color="black" /> Bank 
        </Text>

      </View>

      <View>

       <Text>Cadastre-se</Text>

       <View>

          <TextInput 
            placeholder='Aqui vai seu nome'
            value={name}
            onChangeText={(e)=>setName(e)}
          />

          <TextInput 
            placeholder='Aqui sua idade'
            value={age}
            onChangeText={(e)=>setAge(e)}
            keyboardType='numeric'
          />

          <Picker
             selectedValue={selectedGender}
              onValueChange={(item) => setSelectedGender(item)}
          >

            {
              genderList.map((itemValue, key) => (
                  <Picker.Item key={key} value={itemValue} label={itemValue} />
                )
              )
            }

          </Picker>

          <Slider 
            minimumValue={0}
            maximumValue={100}
            value={limit}
            onValueChange={(e)=> setLimit(e)}
          />

          <Text>Limite: {limit.toFixed(0)}</Text>

          <Text>Voce é maior de idade?</Text>        
          <Switch 
            value={isActive}
            onValueChange={(e)=>setIsActive(e)}
            
          />
          

       </View>

       <View>
              
            <Button title='Registrar' onPress={handlerShowData}/>

       </View>

      </View>
     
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
  text:{
    fontSize: 22,
    fontWeight: 'bold'
  }
});

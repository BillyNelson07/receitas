import { View, Text, TouchableOpacity } from "react-native";
import { useState } from 'react'
import { Image, ScrollView } from "react-native";
import AdicionarReceitas from "../componentes/AdicionarReceitas";


export default function Receitas({navegar}) {

    const [view, setView] = useState('lista');
    const [receitas, setReceitas] = useState([]);

    return (
        <View>
            <ScrollView>
                
                <View>

                    <TouchableOpacity onPress={() => navegar('home')}>
                        <Image source={require('../assets/arrow-bg.png')}/>
                    </TouchableOpacity>
                    <Text>RECEITAS</Text>

                </View>
                
                

                {(view === 'lista') ? (
                    <View>
                        
                        <TouchableOpacity onPress={() => setView('formulario')}>
                                    <Text>Adicionar Receita</Text>
                        </TouchableOpacity>

                        {(receitas.length === 0) ? (
                            <Text>Nenhuma receita cadastrada</Text>
                        ) : (
                            <View>

                            </View>
                        )}
                    </View>
                )  : (
                    <View>
                        <AdicionarReceitas></AdicionarReceitas>
                    </View>
                )}

            </ScrollView>
        </View>
    )
}
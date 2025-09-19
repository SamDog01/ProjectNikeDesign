import { View, StyleSheet, Text,Button } from "react-native";
import { styles } from "../Navigation/StackNavigation";

const Screen_Start = () => {
    return( 
        <View style={StyleSheet.container}>
        <Text style = {styles.titulo}> "Bem vindo a nike!"</Text>
        <text style={styles.subtitulo}>"Promoções imperdiveis no nosso app"</text>
        </View>

    );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: '#2ED982',
      padding: 20,
    },
    titulo: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 10,
      color: '#fff',
    },
    subtitulo: {
      fontSize: 18,
      color: '#fff',
    },
  });
  
  export default Screen_Start;
  

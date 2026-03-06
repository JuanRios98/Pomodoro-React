import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Timer } from './componentes/timer';
import { Header } from './componentes/header';
import { useEffect } from 'react';
import { Vibration } from 'react-native';




const Colores = [
  "#f7dc6f", "#b9c3f8", "#90c47d", "#f17d7d"
]

export default function App() {
  const [time, setTime] = useState(25 * 60)
  const [currentTime, setCurrentTime] = useState(0);
  const [isActive, setActive] = useState(false);
  const [isWorking, setWorking] = useState(false);
  const [customTime, setCustomTime] = useState(0);

  useEffect(() => {
    let intervalo = undefined;

    if (isActive) {
      intervalo = setInterval(() => {

        setTime((prevTime) => {

          if (prevTime <= 1) {

            Alert.alert("Tiempo finalizado ⏰", "Tu sesión ha terminado" );
            Vibration.vibrate([1000, 1000, 1000]);

            setActive(false);
            setWorking((prev) => !prev);

            switch (currentTime) {

              case 0:
                return 25 * 60;


              case 1:
                return 5 * 60;

              case 2:

                return 15 * 60;

              case 3:

                return customTime * 60;

              default:
                return 25 * 60;

            }
          }
          return prevTime - 1;
        });

      }, 1000);
    } else { clearInterval(intervalo!); }

    return () => clearInterval(intervalo);

  }, [isActive, currentTime, customTime]);

   return (
    <View style={[styles.container, { backgroundColor: Colores[currentTime] }]}>
      <Text style={styles.titulo}>Pomodoro</Text>


      <Header setTime={setTime} currentTime={currentTime} setCurrentTime={setCurrentTime} setActive={setActive} customTime={customTime} setCustomTime={setCustomTime} ></Header>
      <Timer time={time} />

      <TouchableOpacity onPress={() => setActive(!isActive)}
        style={styles.boton}>
        <Text style={styles.textBoton}>{isActive ? "STOP ⏸ " : "START ▶"} </Text>
      </TouchableOpacity>


      <StatusBar style="auto" />
    </View>

  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'black',
    
    
  },
  tiempo: {
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
    fontStyle: 'italic',
    marginVertical: 20,
    

  },
  titulo: {
    fontSize: 70,
    fontWeight:'bold',
    fontStyle: 'italic',
  },
  boton: {
    marginTop: 20,
    backgroundColor: '#333',
    padding: 20,
    borderRadius: 50,
    alignItems: 'center',
    elevation: 20,
  },
  textBoton: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
    fontStyle: 'italic',
   
  }

});




import React from "react"
import { TouchableOpacity, View, Text, TextInput } from "react-native";
import { StyleSheet } from "react-native";


interface Props {
    setTime: React.Dispatch<React.SetStateAction<number>>;
    currentTime: number;
    setCurrentTime: React.Dispatch<React.SetStateAction<number>>;
    setActive: React.Dispatch<React.SetStateAction<boolean>>;
    customTime: number;
    setCustomTime: React.Dispatch<React.SetStateAction<number>>;

}

const opciones = ["Pomodoro", "Descanso corto", "Descanso largo", "Descanso personalizado"];

export const Header = ({ setTime, currentTime, setCurrentTime, setActive, customTime, setCustomTime }: Props) => {

    const [tiempoP, setTiempoP] = React.useState('');

    function handlePress(index: number): void {

        setCurrentTime(index);
        setActive(false);

        if (index === opciones.length) {
            setCurrentTime(index);
        }
        else {
            const newTime = (index === 0) ? 25 : (index === 1) ? 5 : (index === 2) ? 15 : (index === 3) ? customTime : 0;

            setCurrentTime(index);
            setTime(newTime * 60);
            setActive(false);
        }

    }

    return (
        <View style={styles.container}>
            <View style={styles.containerBotones}>
                {
                    opciones.map((item, index) => (

                        <TouchableOpacity
                            key={index}
                            onPress={() => handlePress(index)}

                            style={[
                                styles.itemStyles,
                                currentTime !== index && { borderColor: "transparent" }
                            ]}>
                            <Text style={{ fontWeight: 'bold', fontStyle: 'italic', fontSize: 11 }}> {item} </Text>
                        </TouchableOpacity>

                    ))

                }
            </View>
            {currentTime === 3 && (
                <View >
                    <TextInput 
                        style={styles.inputStyles}
                        keyboardType="numeric"
                        onChangeText={(time) => {
                            const value = Number(time);
                            setCustomTime(value);
                            setTime(value * 60);
                        }}
                        value={customTime.toString()}
                    />
                </View>
            )}

        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: 10,
        marginVertical: 20,
        borderRadius: 15,
    },
    containerBotones: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        borderRadius: 15,
        borderColor: 'white',
        borderWidth: 3,
        padding: 5,


    },
    itemStyles: {
        borderWidth: 3,
        padding: 5,
        flex: 1,
        marginHorizontal: 5,
        borderRadius: 10,
        borderColor: 'white',
        alignItems: 'center',
        marginBottom: 5,
    },
    inputStyles: {

        borderColor: 'white',
        width: '100%',
        padding: 15,
        backgroundColor: 'white',
        borderRadius: 10,
        marginTop: 10,


    }

});


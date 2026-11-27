import React, { useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './Data.js';

const Add = ({ navigation }) => {
    const [name, setName] = useState('');
    const [desc, setDesc] = useState('');
    const [avatar, setAvatar] = useState('');
    const [type, setType] = useState('TECHNOLOGY');

    return (
        <View style={styles.container}>
            <Text style={styles.headerText}>Add New Mod</Text>

            <Text style={styles.label}>Name:</Text>
            <TextInput
                style={styles.input}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Brief Description:</Text>
            <TextInput
                style={styles.input}
                multiline={true}
                onChangeText={(text) => setDesc(text)}
            />

            <Text style={styles.label}>Avatar Path (Modrinth):</Text>
            <TextInput
                style={styles.input}
                multiline={true}
                onChangeText={(text) => setAvatar(text)}
            />

            <Text style={styles.label}>Category:</Text>
            <View style={styles.pickerContainer}>
                <Picker selectedValue={type} onValueChange={(text) => setType(text)}>
                    <Picker.Item label="TECHNOLOGY" value="TECHNOLOGY" />
                    <Picker.Item label="HORROR" value="HORROR" />
                    <Picker.Item label="ADVENTURE" value="ADVENTURE" />
                </Picker>
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="Submit"
                    onPress={() => {
                        let indexnum = 0;
                        let cardBg = '#FFFFFF';
                        let fontColor = '#000000';

                        if (type === 'HORROR') {
                            indexnum = 1;
                            cardBg = '#000000';
                            fontColor = '#FF0000';
                        } else if (type === 'ADVENTURE') {
                            indexnum = 2;
                            cardBg = '#F5F5DC';
                            fontColor = '#000000';
                        }

                        let item = {
                            name: name,
                            desc: desc,
                            avatar: avatar,
                            cardBg: cardBg,
                            fontColor: fontColor,
                        };
                        datasource[indexnum].data.push(item);
                        navigation.navigate('Home');
                    }}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'lightgreen',
        paddingTop: 40,
        paddingHorizontal: 18,
    },
    headerText: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 16,
    },
    label: {
        fontSize: 15,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1.5,
        borderColor: 'black',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 8,
        marginBottom: 12,
    },
    pickerContainer: {
        backgroundColor: 'white',
        borderWidth: 1.5,
        borderColor: 'black',
        borderRadius: 8,
        marginBottom: 12,
    },
    buttonContainer: {
        marginTop: 8,
    },
});

export default Add;
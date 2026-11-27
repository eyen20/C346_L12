import React, { useState } from 'react';
import { View, Text, Button, TextInput, Alert, StyleSheet } from 'react-native';
import { datasource } from './Data.js';

const Edit = ({ navigation, route }) => {
    const [name, setName] = useState(route.params.name);
    const [desc, setDesc] = useState(route.params.desc);
    const [avatar, setAvatar] = useState(route.params.avatar);
    const [cardBg, setCardBg] = useState(route.params.cardBg);
    const [fontColor, setFontColor] = useState(route.params.fontColor);

    return (
        <View style={styles.container}>
            <Text style={styles.headerText}>Edit Mod</Text>

            <Text style={styles.label}>Name:</Text>
            <TextInput
                value={name}
                style={styles.input}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Brief Description:</Text>
            <TextInput
                value={desc}
                style={styles.input}
                multiline={true}
                onChangeText={(text) => setDesc(text)}
            />

            <Text style={styles.label}>Avatar Path (Modrinth):</Text>
            <TextInput
                value={avatar}
                style={styles.input}
                multiline={true}
                onChangeText={(text) => setAvatar(text)}
            />

            <Text style={styles.label}>Card Background Color:</Text>
            <TextInput
                value={cardBg}
                style={styles.input}
                onChangeText={(text) => setCardBg(text)}
            />

            <Text style={styles.label}>Font Color:</Text>
            <TextInput
                value={fontColor}
                style={styles.input}
                onChangeText={(text) => setFontColor(text)}
            />

            <View style={styles.buttonContainer}>
                <Button
                    title="Save"
                    onPress={() => {
                        let indexnum = 0;
                        if (route.params.type == "HORROR") {
                            indexnum = 1;
                        } else if (route.params.type == "ADVENTURE") {
                            indexnum = 2;
                        }

                        datasource[indexnum].data[route.params.index].name = name;
                        datasource[indexnum].data[route.params.index].desc = desc;
                        datasource[indexnum].data[route.params.index].avatar = avatar;
                        datasource[indexnum].data[route.params.index].cardBg = cardBg;
                        datasource[indexnum].data[route.params.index].fontColor = fontColor;
                        navigation.navigate("Home");
                    }}
                />
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="Delete"
                    color="red"
                    onPress={() => {
                        let indexnum = 0;
                        if (route.params.type == "HORROR") {
                            indexnum = 1;
                        } else if (route.params.type == "ADVENTURE") {
                            indexnum = 2;
                        }

                        Alert.alert('Confirm Delete', 'Are you sure?', [
                            {
                                text: 'Yes',
                                onPress: () => {
                                    datasource[indexnum].data.splice(route.params.index, 1);
                                    navigation.navigate('Home');
                                },
                            },
                            { text: 'No' },
                        ]);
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
    buttonContainer: {
        marginTop: 8,
    },
});

export default Edit;
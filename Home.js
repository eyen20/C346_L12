import { StatusBar } from 'expo-status-bar';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    SectionList,
    Image,
    Alert,
    Button,
} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import {datasource} from './Data';

const Home = ({navigation}) => {
    const renderItem = ({ item, section, index }) => {
        return (
            <TouchableOpacity
                style={[styles.modsRow, { backgroundColor: item.cardBg }]}
                onPress={() => {
                    navigation.navigate("Edit", {
                        index: index,
                        type: section.title,
                        name: item.name,
                        desc: item.desc,
                        avatar: item.avatar,
                        cardBg: item.cardBg,
                        fontColor: item.fontColor,
                    });
                }}
            >
                <Image
                    source={{ uri: 'https://cdn.modrinth.com/data/' + item.avatar}}
                    style={styles.iconImage}
                    resizeMode="contain"
                />
                <View style={styles.nameContainer}>
                    <Text style={[styles.modsName, { color: item.fontColor }]}>{item.name}</Text>
                    <Text style={[styles.modsDesc, { color: item.fontColor }]}>{item.desc}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    const renderSectionHeader = ({ section }) => {
        return (
            <View style={[styles.headerContainer, { backgroundColor: section.bgColor }]}>
                <FontAwesome6
                    name={section.iconName}
                    size={16}
                    color={section.iconColor}
                />
                <Text style={[styles.headerText, { color: section.headerTextColor }]}>
                    {" "}{section.title}
                </Text>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.buttonDisplay}
                onPress={() => {
                    Alert.alert('Minecraft Mods URL', 'https://modrinth.com/discover/mods');
                }}
            >
                <Text style={styles.buttonDisplayText}>Minecraft Mods</Text>
            </TouchableOpacity>

            <Button
                title="Add Mod"
                onPress={() => {
                    navigation.navigate("Add");
                }}
            />

            <SectionList
                sections={datasource}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
            />

            <StatusBar/>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'lightgreen',
        paddingTop: 36,
        paddingHorizontal: 18,
    },
    buttonDisplay: {
        backgroundColor: 'black',
        height: 44,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: '#52525b',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    buttonDisplayText: {
        color: '#f4f4f5',
        fontSize: 18,
        fontWeight: 'bold',
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 40,
        borderWidth: 1.5,
        borderColor: '#18181b',
        borderRadius: 8,
        marginTop: 10,
        marginBottom: 6,
    },
    headerText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    modsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 3,
        borderColor: 'black',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 10,
        marginTop: 6,
    },
    nameContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: 12,
    },
    modsName: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    modsDesc: {
        fontSize: 12,
        textAlign: 'center',
        marginTop: 4,
    },
    iconImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 2,
        borderColor: '#18181b',
    },
});

export default Home;
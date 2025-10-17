//Importanto os componentes do react native
import {View, TouchableOpacity, Image, Text, StyleSheet} from 'react-native';

//Importando o incone
import Feather from '@expo/vector-icons/Feather';

//Importanto o ar4quivo do tema
import theme from '../../global/styles/theme';

//importando os icones
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Dashboard() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.userWrapper}>
                    <View style={styles.userInfo}>
                        <Image style={styles.photo} source={{uri:'https://randomuser.me/api/portraits/women/8.jpg'}} />
                        <View style={styles.User}>
                            <Text style={styles.userGreeting}>Olá</Text>
                            <Text style={styles.userName}>Ana Beatriz Lobo</Text>
                        </View>
                    </View>
                    
                    <TouchableOpacity>
                        <Ionicons styles={styles.icon} name="power" size={24}/>   
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor: theme.colors.background,
    },

    header:{
        width:'100%',
        height:'10%',
        backgroundColor: theme.colors.primary,
        justifyContent:'center',
        alignItens:'flex-start'
    },

    userWrapper:{
        width:'100%',
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        paddingHorizontal:24
    },

    userInfo:{
        flexDirection:'row',
        alignItems: 'center',
    },

    photo:{
        width:40,
        height:40,
        borderRadius:10
    },

    User:{
        marginLeft: 20
    },

    userGreeting:{
        color: theme.colors.shape,
        fontSize:18,
    },

    userName:{
        color: theme.colors.shape,
        fontSize:18,
        fontWeight:'bold'
    },

    icon:{
        color: theme.colors.secondary
    }
})
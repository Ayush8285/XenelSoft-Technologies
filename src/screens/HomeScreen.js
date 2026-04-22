import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native'

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require('../../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>You're in!</Text>
      <Text style={styles.subtitle}>Welcome to your wellness journey</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  logo: { width: 220, height: 220, marginBottom: 20 },
  title: { fontSize: 40, fontWeight: '700' },
  subtitle: { fontSize: 19, color: '#777', marginBottom: 30 },
  button: {
    backgroundColor: '#EC1E79',
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 50
  },
  buttonText: { color: '#fff', fontWeight: '600' }
})

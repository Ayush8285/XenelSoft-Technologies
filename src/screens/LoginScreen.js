import { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ScrollView
} from 'react-native'
import { Ionicons, AntDesign } from '@expo/vector-icons'
import { loginUser } from '../api'

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [hidePwd, setHidePwd] = useState(true)

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Please fill all fields')
      return
    }
    try {
      await loginUser({ email, password })
      navigation.navigate('Home')
    } catch (err) {
      Alert.alert(err.message)
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={require('../../assets/logo.png')} style={styles.logo} />

      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Sign in to continue your wellness journey</Text>

      <Text style={styles.label}>Email or Phone Number</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email or phone number"
        placeholderTextColor="#999"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Password</Text>
      <View style={styles.pwdRow}>
        <TextInput
          style={styles.pwdInput}
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          placeholderTextColor="#999"
          secureTextEntry={hidePwd}
        />
        <TouchableOpacity onPress={() => setHidePwd(!hidePwd)}>
          <Ionicons
            name={hidePwd ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color="#888"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Continue  </Text>
      </TouchableOpacity>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.or}>Or</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity style={styles.googleBtn}>
        <AntDesign name="google" size={18} color="#EA4335" />
        <Text style={styles.googleText}>  Sign in with Google</Text>
      </TouchableOpacity>

      <View style={styles.bottom}>
        <Text style={styles.bottomText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.link}>Sign up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#fff', padding: 15, paddingTop: 60, flexGrow: 1 },
  logo: { width: 180, height: 180, alignSelf: 'center' },
  title: { fontSize: 40, fontWeight: '700', textAlign: 'center', marginTop: 10 },
  subtitle: { fontSize: 19, color: '#777', textAlign: 'center', marginBottom: 30 },
  label: { fontSize: 13, marginTop: 10, color: '#000' },
  input: {
    backgroundColor: '#F2F2F2',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 5,
    fontSize: 13
  },
  pwdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    borderRadius: 25,
    paddingHorizontal: 16,
    marginTop: 5
  },
  pwdInput: { flex: 1, paddingVertical: 12, fontSize: 13 },
  forgot: {
    alignSelf: 'flex-end',
    color: '#888',
    fontSize: 12,
    marginTop: 8,
    marginBottom: 20
  },
  button: {
    backgroundColor: '#EC1E79',
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center'
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16
  },
  line: { flex: 1, height: 1, backgroundColor: '#EEE' },
  or: { marginHorizontal: 10, color: '#777', fontSize: 13 },
  googleBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10
  },
  googleText: { fontSize: 14, color: '#000' },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40
  },
  bottomText: { color: '#777', fontSize: 13 },
  link: {
    color: '#EC1E79',
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline'
  }
})

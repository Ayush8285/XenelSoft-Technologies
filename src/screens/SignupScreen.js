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
import { registerUser } from '../api'

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [hidePwd, setHidePwd] = useState(true)
  const [hideCpwd, setHideCpwd] = useState(true)

  const handleSignup = async () => {
    if (!name || !email || !mobile || !password) {
      Alert.alert('Please fill all fields')
      return
    }
    if (password !== confirm) {
      Alert.alert('Passwords do not match')
      return
    }
    try {
      await registerUser({
        name,
        email,
        mobile,
        password,
        password_confirmation: confirm
      })
      navigation.navigate('Verification', { email })
    } catch (err) {
      Alert.alert(err.message)
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Image source={require('../../assets/logo.png')} style={styles.logo} />

      <Text style={styles.title}>Let's Get Started</Text>
      <Text style={styles.subtitle}>Sign Up to start your wellness journey</Text>

      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter your full name"
        placeholderTextColor="#999"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        placeholderTextColor="#999"
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        value={mobile}
        onChangeText={setMobile}
        placeholder="Enter your phone number"
        placeholderTextColor="#999"
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Create Password</Text>
      <View style={styles.pwdRow}>
        <TextInput
          style={styles.pwdInput}
          value={password}
          onChangeText={setPassword}
          placeholder="Create a password"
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

      <Text style={styles.label}>Confirm Password</Text>
      <View style={styles.pwdRow}>
        <TextInput
          style={styles.pwdInput}
          value={confirm}
          onChangeText={setConfirm}
          placeholder="Confirm your password"
          placeholderTextColor="#999"
          secureTextEntry={hideCpwd}
        />
        <TouchableOpacity onPress={() => setHideCpwd(!hideCpwd)}>
          <Ionicons
            name={hideCpwd ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color="#888"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Verify  →</Text>
      </TouchableOpacity>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.or}>Or</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity style={styles.googleBtn}>
        <AntDesign name="google" size={18} color="#EA4335" />
        <Text style={styles.googleText}>  Sign Up with Google</Text>
      </TouchableOpacity>

      <View style={styles.bottom}>
        <Text style={styles.bottomText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 60,
    flexGrow: 1
  },
  logo: { width: 180, height: 180, alignSelf: 'center' },
  title: { fontSize: 40, fontWeight: '700', textAlign: 'center', marginTop: 8 },
  subtitle: { fontSize: 19, color: '#777', textAlign: 'center', marginBottom: 22 },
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
  button: {
    backgroundColor: '#EC1E79',
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 14
  },
  line: { flex: 1, height: 1, backgroundColor: '#EEE' },
  or: { marginHorizontal: 10, color: '#777', fontSize: 13 },
  googleBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8
  },
  googleText: { fontSize: 14, color: '#000' },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24
  },
  bottomText: { color: '#777', fontSize: 13 },
  link: {
    color: '#EC1E79',
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline'
  }
})

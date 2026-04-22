import { useState, useEffect } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert
} from 'react-native'
import { verifyOtp } from '../api'

export default function VerificationScreen({ route, navigation }) {
  const { email } = route.params
  const [otp, setOtp] = useState('')
  const [timer, setTimer] = useState(30)

  useEffect(() => {
    if (timer > 0) {
      const id = setTimeout(() => setTimer(timer - 1), 1000)
      return () => clearTimeout(id)
    }
  }, [timer])

  const handleVerify = async () => {
    if (otp.length !== 6) {
      Alert.alert('Please enter the 6-digit code')
      return
    }
    try {
      await verifyOtp({ email, otp })
      navigation.navigate('Login')
    } catch (err) {
      Alert.alert(err.message)
    }
  }

  const handleResend = () => {
    setOtp('')
    setTimer(30)
    Alert.alert('A new OTP has been sent to your email')
  }

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/logo.png')} style={styles.logo} />

      <Text style={styles.title}>Verification</Text>
      <Text style={styles.subtitle}>Verify yourself to start your journey</Text>

      <Text style={styles.info}>Enter the code sent to</Text>
      <Text style={styles.email}>{email}</Text>
      <Text style={styles.valid}>Your code is valid for 10 minutes</Text>

      <TextInput
        style={styles.input}
        value={otp}
        onChangeText={setOtp}
        keyboardType="number-pad"
        maxLength={6}
        placeholder="------"
        placeholderTextColor="#CCC"
      />

      <View style={styles.resendRow}>
        <Text style={styles.resendText}>Didn't receive code? </Text>
        {timer > 0 ? (
          <Text style={styles.resendMuted}>
            Resend in 00:{String(timer).padStart(2, '0')}s
          </Text>
        ) : (
          <TouchableOpacity onPress={handleResend}>
            <Text style={styles.resendLink}>Resend Code</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Get Started  →</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    paddingTop: 60,
    alignItems: 'center'
  },
  logo: { width: 180, height: 180 },
  title: { fontSize: 40, fontWeight: '700', marginTop: 8 },
  subtitle: { fontSize: 19, color: '#777', marginBottom: 28, textAlign: 'center' },
  info: { fontSize: 13, color: '#777', textAlign: 'center' },
  email: { fontSize: 15, fontWeight: '700', marginTop: 4, color: '#000' },
  valid: { fontSize: 12, color: '#999', marginTop: 6, marginBottom: 24 },
  input: {
    width: '80%',
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    padding: 14,
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 10,
    color: '#000'
  },
  resendRow: {
    flexDirection: 'row',
    marginVertical: 24
  },
  resendText: { fontSize: 13, color: '#777' },
  resendMuted: { fontSize: 13, color: '#999' },
  resendLink: {
    fontSize: 13,
    color: '#E0A85C',
    textDecorationLine: 'underline',
    fontWeight: '600'
  },
  button: {
    backgroundColor: '#EC1E79',
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
    width: '100%'
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 14 }
})

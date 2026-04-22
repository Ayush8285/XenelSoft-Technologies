const BASE_URL = 'https://mobileappindia.com/spiritualwellness/api'

async function post(url, body) {
  const res = await fetch(BASE_URL + url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Something went wrong')
  return data
}

export const registerUser = (body) => post('/register', body)
export const verifyOtp = (body) => post('/verify-otp', body)
export const loginUser = (body) => post('/login', body)

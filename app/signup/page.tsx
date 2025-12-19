"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UserPlus, Loader2, RefreshCw, Check, X } from "lucide-react"
import { auth, googleProvider } from "@/lib/firebase"
import { createUserWithEmailAndPassword, signInWithPopup, updateProfile } from "firebase/auth"

export default function SignupPage() {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [passwordStrength, setPasswordStrength] = useState({
    hasMinLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecialChar: false,
    score: 0
  })
  const router = useRouter()

  const generateStrongPassword = () => {
    const length = 16
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const lowercase = "abcdefghijklmnopqrstuvwxyz"
    const numbers = "0123456789"
    const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?"
    const allChars = uppercase + lowercase + numbers + symbols

    let generatedPassword = ""
    // Ensure at least one of each type
    generatedPassword += uppercase[Math.floor(Math.random() * uppercase.length)]
    generatedPassword += lowercase[Math.floor(Math.random() * lowercase.length)]
    generatedPassword += numbers[Math.floor(Math.random() * numbers.length)]
    generatedPassword += symbols[Math.floor(Math.random() * symbols.length)]

    // Fill the rest randomly
    for (let i = generatedPassword.length; i < length; i++) {
      generatedPassword += allChars[Math.floor(Math.random() * allChars.length)]
    }

    // Shuffle the password
    const shuffled = generatedPassword.split('').sort(() => Math.random() - 0.5).join('')
    setPassword(shuffled)
    setConfirmPassword(shuffled)
  }

  useEffect(() => {
    const hasMinLength = password.length >= 8
    const hasUppercase = /[A-Z]/.test(password)
    const hasLowercase = /[a-z]/.test(password)
    const hasNumber = /[0-9]/.test(password)
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)

    const score = [hasMinLength, hasUppercase, hasLowercase, hasNumber, hasSpecialChar].filter(Boolean).length

    setPasswordStrength({
      hasMinLength,
      hasUppercase,
      hasLowercase,
      hasNumber,
      hasSpecialChar,
      score
    })
  }, [password])

  const validatePasswordStrength = (password: string): string | null => {
    if (password.length < 8) {
      return "Password must be at least 8 characters long"
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter"
    }
    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter"
    }
    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number"
    }
    if (!/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) {
      return "Password must contain at least one special character"
    }
    return null
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Validate password strength
    const passwordError = validatePasswordStrength(password)
    if (passwordError) {
      setError(passwordError)
      setIsLoading(false)
      return
    }

    // Validate password match
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(userCredential.user, {
        displayName: `${firstName} ${lastName}`.trim()
      })
      router.push("/dashboard")
    } catch (err: any) {
      console.error(err)
      setError("Failed to create account. Email might be in use.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignup = async () => {
    setIsLoading(true)
    setError("")
    try {
      await signInWithPopup(auth, googleProvider)
      router.push("/dashboard")
    } catch (err: any) {
      console.error(err)
      setError("Failed to sign up with Google.")
    } finally {
      setIsLoading(false)
    }
  }

  const getStrengthColor = () => {
    if (passwordStrength.score === 0) return "bg-gray-500"
    if (passwordStrength.score <= 2) return "bg-red-500"
    if (passwordStrength.score <= 3) return "bg-yellow-500"
    if (passwordStrength.score === 4) return "bg-blue-500"
    return "bg-green-500"
  }

  const getStrengthText = () => {
    if (passwordStrength.score === 0) return "No password"
    if (passwordStrength.score <= 2) return "Weak"
    if (passwordStrength.score <= 3) return "Fair"
    if (passwordStrength.score === 4) return "Good"
    return "Strong"
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-2 text-center">
          <Image src="/logo.svg" alt="TechsSlashes Logo" width={200} height={200} className="mx-auto mb-4" />
          <h1 className="text-2xl font-bold tracking-tight">Create an account</h1>
          <p className="text-muted-foreground">Start your 14-day free trial. No credit card required.</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="first-name">First name</Label>
              <Input
                id="first-name"
                placeholder="First name"
                className="bg-secondary/50"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="last-name">Last name</Label>
              <Input
                id="last-name"
                placeholder="Last name"
                className="bg-secondary/50"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Work Email</Label>
            <Input
              id="email"
              placeholder="name@company.com"
              type="email"
              className="bg-secondary/50"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-auto p-0 text-xs text-primary hover:text-primary/80"
                onClick={generateStrongPassword}
              >
                <RefreshCw className="h-3 w-3 mr-1" />
                Generate Strong Password
              </Button>
            </div>
            <Input
              id="password"
              placeholder="Min. 8 characters"
              type="password"
              className="bg-secondary/50"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />

            {password && (
              <div className="space-y-2 mt-2 p-3 rounded-lg bg-secondary/20 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium">Password Strength:</span>
                  <span className={`text-xs font-bold ${passwordStrength.score <= 2 ? 'text-red-500' :
                    passwordStrength.score <= 3 ? 'text-yellow-500' :
                      passwordStrength.score === 4 ? 'text-blue-500' : 'text-green-500'
                    }`}>
                    {getStrengthText()}
                  </span>
                </div>
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all ${i <= passwordStrength.score ? getStrengthColor() : 'bg-gray-700'
                        }`}
                    />
                  ))}
                </div>
                <div className="space-y-1.5">
                  <div className={`flex items-center gap-2 text-xs ${passwordStrength.hasMinLength ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {passwordStrength.hasMinLength ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    <span>At least 8 characters</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${passwordStrength.hasUppercase ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {passwordStrength.hasUppercase ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    <span>One uppercase letter</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${passwordStrength.hasLowercase ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {passwordStrength.hasLowercase ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    <span>One lowercase letter</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${passwordStrength.hasNumber ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {passwordStrength.hasNumber ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    <span>One number</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${passwordStrength.hasSpecialChar ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {passwordStrength.hasSpecialChar ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    <span>One special character</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirm Password</Label>
            <Input
              id="confirm-password"
              placeholder="Re-enter password"
              type="password"
              className="bg-secondary/50"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>

          {error && <p className="text-red-500 text-sm bg-red-500/10 p-2 rounded">{error}</p>}

          <Button type="submit" className="w-full neon-glow h-11" disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserPlus className="mr-2 h-4 w-4" />}
            Create Account
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-muted" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <Button
            variant="outline"
            type="button"
            className="w-full border-muted bg-secondary/20 hover:bg-secondary/40 hover:text-white"
            onClick={handleGoogleSignup}
            disabled={isLoading}
          >
            Google
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-blue-500 hover:text-blue-400">
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}

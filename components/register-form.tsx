"use client"

import { useState } from "react"
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface RegisterFormProps {
  onSwitchToLogin: () => void
}

export function RegisterForm({ onSwitchToLogin }: RegisterFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirmPassword?: string }>({})
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean; confirmPassword?: boolean }>({})

  const validateEmail = (value: string) => {
    if (!value) return "E-mail é obrigatório"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "E-mail inválido"
    return undefined
  }

  const validatePassword = (value: string) => {
    if (!value) return "Senha é obrigatória"
    if (value.length < 6) return "Senha deve ter pelo menos 6 caracteres"
    return undefined
  }

  const validateConfirmPassword = (value: string) => {
    if (!value) return "Confirmação de senha é obrigatória"
    if (value !== password) return "As senhas não coincidem"
    return undefined
  }

  const handleBlur = (field: "email" | "password" | "confirmPassword") => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    if (field === "email") {
      setErrors((prev) => ({ ...prev, email: validateEmail(email) }))
    } else if (field === "password") {
      setErrors((prev) => ({ ...prev, password: validatePassword(password) }))
    } else {
      setErrors((prev) => ({ ...prev, confirmPassword: validateConfirmPassword(confirmPassword) }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const emailError = validateEmail(email)
    const passwordError = validatePassword(password)
    const confirmPasswordError = validateConfirmPassword(confirmPassword)
    
    setErrors({ email: emailError, password: passwordError, confirmPassword: confirmPasswordError })
    setTouched({ email: true, password: true, confirmPassword: true })
    
    if (emailError || passwordError || confirmPasswordError) return

    setIsLoading(true)
    // Simular registro
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      {/* Email Input */}
      <div className="space-y-2">
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => handleBlur("email")}
            className={cn(
              "h-14 pl-12 pr-4 text-base bg-card border-2 rounded-xl transition-all duration-200",
              "focus:border-[#54C588] focus:ring-2 focus:ring-[#54C588]/20",
              touched.email && errors.email ? "border-destructive" : "border-border"
            )}
          />
        </div>
        {touched.email && errors.email && (
          <p className="text-sm text-destructive pl-1 animate-in fade-in slide-in-from-top-1">
            {errors.email}
          </p>
        )}
      </div>

      {/* Password Input */}
      <div className="space-y-2">
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => handleBlur("password")}
            className={cn(
              "h-14 pl-12 pr-12 text-base bg-card border-2 rounded-xl transition-all duration-200",
              "focus:border-[#54C588] focus:ring-2 focus:ring-[#54C588]/20",
              touched.password && errors.password ? "border-destructive" : "border-border"
            )}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
        {touched.password && errors.password && (
          <p className="text-sm text-destructive pl-1 animate-in fade-in slide-in-from-top-1">
            {errors.password}
          </p>
        )}
      </div>

      {/* Confirm Password Input */}
      <div className="space-y-2">
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirmar Senha"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onBlur={() => handleBlur("confirmPassword")}
            className={cn(
              "h-14 pl-12 pr-12 text-base bg-card border-2 rounded-xl transition-all duration-200",
              "focus:border-[#54C588] focus:ring-2 focus:ring-[#54C588]/20",
              touched.confirmPassword && errors.confirmPassword ? "border-destructive" : "border-border"
            )}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
        {touched.confirmPassword && errors.confirmPassword && (
          <p className="text-sm text-destructive pl-1 animate-in fade-in slide-in-from-top-1">
            {errors.confirmPassword}
          </p>
        )}
      </div>

      {/* Register Button */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-14 text-base font-semibold bg-[#54C588] hover:bg-[#4FC68B] text-white rounded-xl shadow-lg shadow-[#54C588]/30 transition-all duration-200 hover:shadow-xl hover:shadow-[#54C588]/40 active:scale-[0.98]"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Criando conta...
          </>
        ) : (
          "Criar Conta"
        )}
      </Button>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-background px-4 text-muted-foreground">ou continue com</span>
        </div>
      </div>

      {/* Social Buttons */}
      <div className="space-y-3">
        <Button
          type="button"
          variant="outline"
          className="w-full h-14 text-base font-medium border-2 border-[#056000] text-[#056000] rounded-xl hover:bg-[#056000]/5 transition-all duration-200"
        >
          <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continuar com Google
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full h-14 text-base font-medium border-2 border-[#056000] text-[#056000] rounded-xl hover:bg-[#056000]/5 transition-all duration-200"
        >
          <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          Continuar com Facebook
        </Button>
      </div>

      {/* Login Link */}
      <p className="text-center text-muted-foreground pt-4">
        Já tem conta?{" "}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-[#056000] font-semibold hover:underline transition-all"
        >
          Entrar
        </button>
      </p>
    </form>
  )
}

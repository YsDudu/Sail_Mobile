"use client"

import { useState } from "react"
import Image from "next/image"
import { LoginForm } from "@/components/login-form"
import { RegisterForm } from "@/components/register-form"
import { BackgroundShapes } from "@/components/background-shapes"

type AuthView = "login" | "register"

export default function AuthPage() {
  const [view, setView] = useState<AuthView>("login")

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden">
      <BackgroundShapes />
      
      {/* Main content container - mobile-first design */}
      <div className="relative z-10 w-full max-w-md mx-auto px-6 py-12 flex flex-col items-center">
        {/* Logo */}
        <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo_site-gG5GVt1AZFjvt3aAWmenHKcb8EB92W.png"
            alt="Sail - Auxiliar de Vendas"
            width={180}
            height={80}
            className="h-20 w-auto"
            priority
          />
        </div>

        {/* Title and Subtitle */}
        <div className="text-center mb-8 animate-in fade-in slide-in-from-top-4 duration-500 delay-100">
          {view === "login" ? (
            <>
              <h1 className="text-2xl font-bold text-foreground mb-2 text-balance">
                Bem-vindo ao Sail
              </h1>
              <p className="text-muted-foreground text-base">
                Seu auxiliar inteligente de vendas
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-foreground mb-2 text-balance">
                Criar Conta
              </h1>
              <p className="text-muted-foreground text-base">
                Comece a impulsionar suas vendas
              </p>
            </>
          )}
        </div>

        {/* Form Container with animation */}
        <div 
          className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200"
          key={view}
        >
          {view === "login" ? (
            <LoginForm onSwitchToRegister={() => setView("register")} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setView("login")} />
          )}
        </div>

        {/* Safe area spacing for mobile */}
        <div className="h-8" />
      </div>
    </main>
  )
}

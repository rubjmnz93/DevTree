import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { isAxiosError } from "axios"
import ErrorMessage from "../components/ErrorMessage"
import type { LoginForm } from "../types"
import { toast } from "sonner"
import api from "../config/axios"


export default function LoginView() {

    const initialValues: LoginForm = {
        email: '',
        password: ''
    }

    const { register, reset, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>(
        { defaultValues: initialValues }
    )

    const handleLogin = async (formData: LoginForm) => {
        try {
            const { data } = await api.post('/auth/login', formData)
            localStorage.setItem('AUTH_TOKEN', data)
            reset()
        } catch (error) {
            if (isAxiosError(error) && error.response) {
                const data: unknown = error.response.data

                if (typeof data === 'object' && data !== null && 'error' in data) {
                    const message = data.error
                    if (typeof message === 'string') {
                        toast.error(message)
                        return
                    }
                }

                if (typeof data === 'object' && data !== null && 'errors' in data) {
                    const validationErrors = data.errors
                    if (Array.isArray(validationErrors)) {
                        const firstError = validationErrors.find(error =>
                            typeof error === 'object' && error !== null && 'msg' in error
                        )

                        if (typeof firstError === 'object' && firstError !== null && 'msg' in firstError) {
                            const message = firstError.msg
                            if (typeof message === 'string') {
                                toast.error(message)
                                return
                            }
                        }
                    }
                }

                toast.error('No se pudo iniciar sesión')
            } else {
                toast.error('No se pudo conectar con el servidor')
            }
        }
    }

    return (
        <>
            <h1 className='text-2xl md:text-3xl text-white font-bold'>Inicia Sesión en tu cuenta</h1>

            <form
                noValidate
                onSubmit={handleSubmit(handleLogin)}
                className="bg-white px-5 py-8 rounded-lg space-y-5 mt-6"
            >
                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="email" className="text-lg text-slate-500">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Email de Inicio de Sesión"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register("email", {
                            required: "El email es obligatorio",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "El email no tiene un formato válido"
                            }
                        })}
                    />
                    {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                </div>
                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="password" className="text-lg text-slate-500">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Contraseña de Inicio de Sesión"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register("password", {
                            required: "La contraseña es obligatoria"
                        })}
                    />
                    {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
                </div>
                <input
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-cyan-400 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    value={isSubmitting ? 'Iniciando Sesión...' : 'Iniciar Sesión'}
                />
            </form>

            <nav className='mt-5'>
                <Link
                    className='text-center text-white text-lg block'
                    to="/auth/register">
                    ¿No tienes cuenta? Regístrate
                </Link>
            </nav>
        </>
    )
}
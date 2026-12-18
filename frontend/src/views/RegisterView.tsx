import { Link, useNavigate } from "react-router-dom"
import { useForm, useWatch } from "react-hook-form"
import { isAxiosError } from "axios"
import ErrorMessage from "../components/ErrorMessage"
import type { RegisterForm } from "../types"
import { toast } from "sonner"
import api from "../config/axios"


export default function RegisterView() {
    const navigate = useNavigate()

    const initialValues: RegisterForm = {
        name: '',
        email: '',
        handle: '',
        password: '',
        password_confirmation: ''
    }

    const { register, control, reset, handleSubmit, formState: { errors } } = useForm<RegisterForm>(
        { defaultValues: initialValues }
    )
    const password = useWatch({ control, name: "password" })

    const handleRegister = async (formData: RegisterForm) => {
        const registerData = {
            handle: formData.handle,
            name: formData.name,
            email: formData.email,
            password: formData.password
        }

        try {
            const response = await api.post('/auth/register', registerData)
            toast.success(response.data.message)
            reset()
            navigate('/auth/login')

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
                        const firstError = validationErrors.find(validationError =>
                            typeof validationError === 'object'
                            && validationError !== null
                            && 'msg' in validationError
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

                toast.error('No se pudo crear la cuenta')
            } else {
                toast.error('No se pudo conectar con el servidor')
            }
        }
    }

    return (
        <>
            <h1 className='text-2xl md:text-3xl text-white font-bold'>Regístrate en tu cuenta</h1>

            <form
                noValidate
                onSubmit={handleSubmit(handleRegister)}
                className="bg-white px-5 py-8 rounded-lg space-y-5 mt-6"
            >
                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="name" className="text-lg text-slate-500">Nombre</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Tu Nombre"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register("name", { required: "El nombre es obligatorio" })}
                    />
                    {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                </div>
                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="email" className="text-lg text-slate-500">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Email de Registro"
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
                    <label htmlFor="handle" className="text-lg text-slate-500">Handle</label>
                    <input
                        id="handle"
                        type="text"
                        placeholder="Nombre de usuario: sin espacios"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register("handle", { required: "El handle es obligatorio" })}
                    />
                    {errors.handle && <ErrorMessage>{errors.handle.message}</ErrorMessage>}
                </div>
                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="password" className="text-lg text-slate-500">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Contraseña de Registro"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register("password", {
                            required: "La contraseña es obligatoria",
                            minLength: {
                                value: 6,
                                message: "La contraseña debe tener al menos 6 caracteres"
                            },
                            deps: ["password_confirmation"]
                        })}
                    />
                    {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
                </div>

                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="password_confirmation" className="text-lg text-slate-500">Repetir Contraseña</label>
                    <input
                        id="password_confirmation"
                        type="password"
                        placeholder="Repetir Contraseña"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register("password_confirmation", {
                            required: "La confirmación de la contraseña es obligatoria",
                            validate: value => value === password || "Las contraseñas no coinciden"
                        })}
                    />
                    {errors.password_confirmation && <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>}
                </div>

                <input
                    type="submit"
                    className="bg-cyan-400 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
                    value='Crear Cuenta'
                />
            </form>

            <nav className='mt-5'>
                <Link
                    className='text-center text-white text-lg block'
                    to="/auth/login">
                    ¿Ya tienes cuenta? Inicia sesión
                </Link>
            </nav>
        </>
    )
}
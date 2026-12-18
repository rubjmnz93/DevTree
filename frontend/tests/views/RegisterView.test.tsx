import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

const mocks = vi.hoisted(() => ({
  post: vi.fn(),
  success: vi.fn(),
  error: vi.fn(),
  isAxiosError: vi.fn(),
}))

vi.mock('../../src/config/axios', () => ({
  default: { post: mocks.post },
}))

vi.mock('sonner', () => ({
  toast: {
    success: mocks.success,
    error: mocks.error,
  },
}))

vi.mock('axios', () => ({
  isAxiosError: mocks.isAxiosError,
}))

import RegisterView from '../../src/views/RegisterView'

function renderView() {
  return render(
    <MemoryRouter initialEntries={['/auth/register']}>
      <Routes>
        <Route path="/auth/register" element={<RegisterView />} />
        <Route path="/auth/login" element={<div>Página de inicio de sesión</div>} />
      </Routes>
    </MemoryRouter>,
  )
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Nombre'), 'Ruben')
  await user.type(screen.getByLabelText('E-mail'), 'ruben@example.com')
  await user.type(screen.getByLabelText('Handle'), 'ruben')
  await user.type(screen.getByLabelText('Contraseña'), 'secret1')
  await user.type(screen.getByLabelText('Repetir Contraseña'), 'secret1')
}

describe('RegisterView', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('shows required-field validation and does not call the API', async () => {
    const user = userEvent.setup()
    renderView()

    await user.click(screen.getByRole('button', { name: 'Crear Cuenta' }))

    expect(await screen.findByText('El nombre es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('El email es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('El handle es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('La contraseña es obligatoria')).toBeInTheDocument()
    expect(screen.getByText('La confirmación de la contraseña es obligatoria')).toBeInTheDocument()
    expect(mocks.post).not.toHaveBeenCalled()
  })

  it('validates email, password length and matching passwords', async () => {
    const user = userEvent.setup()
    renderView()

    await user.type(screen.getByLabelText('Nombre'), 'Ruben')
    await user.type(screen.getByLabelText('E-mail'), 'email-invalido')
    await user.type(screen.getByLabelText('Handle'), 'ruben')
    await user.type(screen.getByLabelText('Contraseña'), '123')
    await user.type(screen.getByLabelText('Repetir Contraseña'), '456')
    await user.click(screen.getByRole('button', { name: 'Crear Cuenta' }))

    expect(await screen.findByText('El email no tiene un formato válido')).toBeInTheDocument()
    expect(screen.getByText('La contraseña debe tener al menos 6 caracteres')).toBeInTheDocument()
    expect(screen.getByText('Las contraseñas no coinciden')).toBeInTheDocument()
    expect(mocks.post).not.toHaveBeenCalled()
  })

  it('submits the registration data without the confirmation field and navigates to login', async () => {
    const user = userEvent.setup()
    mocks.post.mockResolvedValueOnce({ data: { message: 'Account created successfully' } })
    renderView()

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Crear Cuenta' }))

    await waitFor(() => {
      expect(mocks.post).toHaveBeenCalledWith('/auth/register', {
        handle: 'ruben',
        name: 'Ruben',
        email: 'ruben@example.com',
        password: 'secret1',
      })
    })
    expect(mocks.success).toHaveBeenCalledWith('Account created successfully')
    expect(await screen.findByText('Página de inicio de sesión')).toBeInTheDocument()
  })

  it('shows a backend error from the error response field', async () => {
    const user = userEvent.setup()
    mocks.isAxiosError.mockReturnValueOnce(true)
    mocks.post.mockRejectedValueOnce({
      response: { data: { error: 'Email already exists' } },
    })
    renderView()

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Crear Cuenta' }))

    await waitFor(() => {
      expect(mocks.error).toHaveBeenCalledWith('Email already exists')
    })
  })

  it('shows a generic server error when the API cannot be reached', async () => {
    const user = userEvent.setup()
    mocks.isAxiosError.mockReturnValueOnce(false)
    mocks.post.mockRejectedValueOnce(new Error('Network Error'))
    renderView()

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Crear Cuenta' }))

    await waitFor(() => {
      expect(mocks.error).toHaveBeenCalledWith('No se pudo conectar con el servidor')
    })
  })
})

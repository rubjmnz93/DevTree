import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'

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

import LoginView from '../../src/views/LoginView'

function renderView() {
  return render(
    <MemoryRouter>
      <LoginView />
    </MemoryRouter>,
  )
}

describe('LoginView', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('shows required-field validation and does not call the API', async () => {
    const user = userEvent.setup()
    renderView()

    await user.click(screen.getByRole('button', { name: 'Iniciar Sesión' }))

    expect(await screen.findByText('El email es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('La contraseña es obligatoria')).toBeInTheDocument()
    expect(mocks.post).not.toHaveBeenCalled()
  })

  it('validates the email format', async () => {
    const user = userEvent.setup()
    renderView()

    await user.type(screen.getByLabelText('E-mail'), 'email-invalido')
    await user.type(screen.getByLabelText('Contraseña'), 'secret1')
    await user.click(screen.getByRole('button', { name: 'Iniciar Sesión' }))

    expect(await screen.findByText('El email no tiene un formato válido')).toBeInTheDocument()
    expect(mocks.post).not.toHaveBeenCalled()
  })

  it('submits valid credentials and resets the form', async () => {
    const user = userEvent.setup()
    mocks.post.mockResolvedValueOnce({ data: 'signed-jwt-token' })
    renderView()

    const email = screen.getByLabelText('E-mail')
    const password = screen.getByLabelText('Contraseña')
    await user.type(email, 'user@example.com')
    await user.type(password, 'secret1')
    await user.click(screen.getByRole('button', { name: 'Iniciar Sesión' }))

    await waitFor(() => {
      expect(mocks.post).toHaveBeenCalledWith('/auth/login', {
        email: 'user@example.com',
        password: 'secret1',
      })
    })
    expect(localStorage.getItem('AUTH_TOKEN')).toBe('signed-jwt-token')
    expect(mocks.success).not.toHaveBeenCalled()
    expect(email).toHaveValue('')
    expect(password).toHaveValue('')
  })

  it('shows the first backend validation error', async () => {
    const user = userEvent.setup()
    mocks.isAxiosError.mockReturnValueOnce(true)
    mocks.post.mockRejectedValueOnce({
      response: {
        data: {
          errors: [{ msg: 'Please provide a valid email' }],
        },
      },
    })
    renderView()

    await user.type(screen.getByLabelText('E-mail'), 'user@example.com')
    await user.type(screen.getByLabelText('Contraseña'), 'secret1')
    await user.click(screen.getByRole('button', { name: 'Iniciar Sesión' }))

    await waitFor(() => {
      expect(mocks.error).toHaveBeenCalledWith('Please provide a valid email')
    })
  })

  it('shows a generic server error when the API cannot be reached', async () => {
    const user = userEvent.setup()
    mocks.isAxiosError.mockReturnValueOnce(false)
    mocks.post.mockRejectedValueOnce(new Error('Network Error'))
    renderView()

    await user.type(screen.getByLabelText('E-mail'), 'user@example.com')
    await user.type(screen.getByLabelText('Contraseña'), 'secret1')
    await user.click(screen.getByRole('button', { name: 'Iniciar Sesión' }))

    await waitFor(() => {
      expect(mocks.error).toHaveBeenCalledWith('No se pudo conectar con el servidor')
    })
  })
})

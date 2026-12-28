
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App'

beforeEach(() => {
  localStorage.clear()
  vi.restoreAllMocks()
  cleanup()
})

describe('CareerAI Application', () => {
  it('renders the dashboard', () => {
    render(<App />)

    expect(screen.getByText('Build your career with confidence.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'CareerAI' })).toBeInTheDocument()
  })

  it('navigates to Resume Analyzer', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Resume Analyzer' }))

    expect(screen.getByText('AI Resume Analyzer')).toBeInTheDocument()
  })

  it('navigates to Job Matcher', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Job Matcher' }))

    expect(screen.getByText('AI Job Matcher')).toBeInTheDocument()
  })

  it('navigates to Interview Prep', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Interview Prep' }))

    expect(screen.getByText('Interview Preparation')).toBeInTheDocument()
  })

  it('adds a job application', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Application Tracker' }))

    fireEvent.change(screen.getByPlaceholderText('Company name'), {
      target: { value: 'TCS' },
    })

    fireEvent.change(screen.getByPlaceholderText('Job role'), {
      target: { value: 'Data Analyst' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Add Application' }))

    expect(screen.getByText('TCS')).toBeInTheDocument()
    expect(screen.getByText('Data Analyst')).toBeInTheDocument()
  })

  it('updates application status', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Application Tracker' }))

    fireEvent.change(screen.getByPlaceholderText('Company name'), {
      target: { value: 'Infosys' },
    })

    fireEvent.change(screen.getByPlaceholderText('Job role'), {
      target: { value: 'Developer' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Add Application' }))

    fireEvent.change(screen.getByRole('combobox', { name: 'Status for Infosys' }), {
      target: { value: 'Interview' },
    })

    expect(screen.getByRole('combobox', { name: 'Status for Infosys' })).toHaveValue('Interview')
  })

  it('deletes an application', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Application Tracker' }))

    fireEvent.change(screen.getByPlaceholderText('Company name'), {
      target: { value: 'Wipro' },
    })

    fireEvent.change(screen.getByPlaceholderText('Job role'), {
      target: { value: 'Analyst' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Add Application' }))
    fireEvent.click(screen.getByRole('button', { name: 'Delete Wipro application' }))

    expect(screen.queryByText('Wipro')).not.toBeInTheDocument()
  })
})

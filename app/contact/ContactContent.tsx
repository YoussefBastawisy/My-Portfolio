'use client'

import { ChangeEvent, FormEvent, ReactNode, useState } from 'react'
import { buttonStyles } from '@/components/Button'
import SectionHeading from '@/components/SectionHeading'
import siteMetadata from '@/data/siteMetadata'

const inputBase =
  'w-full rounded-lg border bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 focus:outline-none dark:bg-gray-950 dark:text-gray-100 dark:placeholder:text-gray-400'

const emptyForm = { name: '', email: '', company: '', projectType: '', message: '' }

type FormData = typeof emptyForm
type Errors = Partial<Record<keyof FormData, string>>

function validate({ name, email, message }: FormData): Errors {
  const errors: Errors = {}
  if (name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.email = 'Please enter a valid email address, like jane@example.com.'
  if (message.trim().length < 10) errors.message = 'Please write a sentence or two.'
  return errors
}

function compose({ name, email, company, projectType, message }: FormData) {
  const facts = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    company.trim() && `Company: ${company.trim()}`,
    projectType && `Project type: ${projectType}`,
  ].filter(Boolean)

  return {
    subject: `Project inquiry from ${name.trim()}${company.trim() ? ` (${company.trim()})` : ''}`,
    body: [message.trim(), '', ...facts].join('\r\n'),
  }
}

interface FieldProps {
  id: keyof FormData
  label: string
  error?: string
  optional?: boolean
  children: ReactNode
}

function Field({ id, label, error, optional, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {optional && (
          <span className="font-normal text-gray-500 dark:text-gray-400"> (optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

const links = [
  { label: 'Email', value: siteMetadata.email, href: `mailto:${siteMetadata.email}` },
  { label: 'LinkedIn', value: 'youssef-bastawisy', href: siteMetadata.linkedin },
  { label: 'GitHub', value: 'YoussefBastawisy', href: siteMetadata.github },
]

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(emptyForm)
  const [errors, setErrors] = useState<Errors>({})
  const [opened, setOpened] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate(formData)
    setErrors(found)

    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      setOpened(false)
      document.getElementById(firstInvalid)?.focus()
      return
    }

    const { subject, body } = compose(formData)
    window.location.href = `mailto:${siteMetadata.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    // A page can't tell whether an email app opened, so the message stays and can be copied
    setCopyState('idle')
    setOpened(true)
  }

  const copyMessage = async () => {
    const { subject, body } = compose(formData)
    try {
      await navigator.clipboard.writeText(`${subject}\r\n\r\n${body}`)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target
    setFormData((data) => ({ ...data, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setCopyState('idle')
  }

  const inputProps = (id: keyof FormData) => ({
    id,
    name: id,
    value: formData[id],
    onChange: handleChange,
    'aria-invalid': errors[id] ? true : undefined,
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
    className: `${inputBase} ${
      errors[id] ? 'border-red-600 dark:border-red-400' : 'border-gray-300 dark:border-gray-700'
    }`,
  })

  return (
    <section className="grid gap-14 pt-14 pb-24 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:pt-20 lg:pb-28">
      <div>
        <SectionHeading
          as="h1"
          title="Let’s work together"
          description="Have a question or a project in mind? Tell me a little about what you’re building and I’ll get back to you."
        />
        <dl className="mt-10 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
          {links.map(({ label, value, href }) => (
            <div key={label} className="grid grid-cols-[6rem_1fr] items-center">
              <dt className="text-sm text-gray-500 dark:text-gray-400">{label}</dt>
              <dd>
                <a
                  href={href}
                  {...(label !== 'Email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="hover:text-primary-600 dark:hover:text-primary-300 flex min-h-13 items-center font-medium break-all"
                >
                  {value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:self-start dark:border-gray-800 dark:bg-gray-900"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Name" error={errors.name}>
            <input type="text" autoComplete="name" required {...inputProps('name')} />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <input type="email" autoComplete="email" required {...inputProps('email')} />
          </Field>
          <Field id="company" label="Company" optional>
            <input type="text" autoComplete="organization" {...inputProps('company')} />
          </Field>
          <Field id="projectType" label="Project type" optional>
            <select {...inputProps('projectType')}>
              <option value="">Select a type</option>
              <option>Agents and orchestration</option>
              <option>Retrieval (RAG)</option>
              <option>Serving and operations</option>
              <option>Training</option>
              <option>Other</option>
            </select>
          </Field>
        </div>

        <Field id="message" label="Message" error={errors.message}>
          <textarea
            rows={7}
            required
            placeholder="What are you building, and where is it stuck?"
            {...inputProps('message')}
          />
        </Field>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="submit" className={`${buttonStyles.primary} w-full sm:w-auto`}>
            Open in my email app
          </button>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Your message is filled in, ready to send.
          </p>
        </div>

        <div role="status" className="mt-0!">
          {opened && (
            <div className="mt-6 border-t border-gray-200 pt-5 dark:border-gray-800">
              <p className="font-medium">Your email app should be open now.</p>
              <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                If nothing opened, copy the message and send it to {siteMetadata.email}.
              </p>
              <button
                type="button"
                onClick={copyMessage}
                className={`${buttonStyles.secondary} mt-4`}
              >
                {copyState === 'copied' ? 'Copied' : 'Copy message'}
              </button>
              {copyState === 'failed' && (
                <p className="mt-3 text-sm text-red-700 dark:text-red-400">
                  Your browser blocked copying. Select the text above and copy it by hand.
                </p>
              )}
            </div>
          )}
        </div>
      </form>
    </section>
  )
}

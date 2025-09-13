'use client'

import { useActionState } from 'react'

import { login } from '@/actions/action'

export default function LoginForm() {
    const [ state, loginAction ] = useActionState(login, undefined)

    return (
        <form className="flex max-w-[300px] flex-col gap-2" action={loginAction}>
            <section aria-label='Enter your email' className="flex flex-col gap-2">
                <label htmlFor="email">Email: </label>
                <input type="email" name="email" id="email" placeholder="Email" />
            </section>
            {state?.errors?.email && <p className='text-sm text-red-600'>{state.errors.email[0]}</p>}

            <section aria-label='Enter your password' className="flex flex-col gap-2">
                <label htmlFor="password">Password: </label>
                <input type="password" name="password" id="password" placeholder="Password" />
            </section>
            {state?.errors?.password && <p className='text-sm text-red-600'>{state.errors.password[0]}</p>}

            <button>Login</button>
        </form>
    )
}
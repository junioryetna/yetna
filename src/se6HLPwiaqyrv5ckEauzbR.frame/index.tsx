import React from 'react'

import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Projects } from './components/Projects'
import { Journey } from './components/Journey'
import { Contact } from './components/Contact'
import { Guestbook } from './components/Guestbook'
import { Mascots } from './components/Mascots'

type Props = Partial<typeof args>

export default function Accueil(props: Props) {
  const { name, role, location, available, email, linkedin, instagram, github } = { ...args, ...props }
  return (
    <div className="min-h-full bg-white font-mono text-black transition-colors duration-300 dark:bg-black dark:text-white">
      <Nav />
      <main className="pt-20">
        <div className="relative w-full overflow-x-hidden">
          <Hero name={name} location={location} available={available} />
          <div className="relative z-20 -mt-[85px] rounded-t-3xl bg-white transition-colors duration-300 dark:bg-black">
            <About name={name} role={role} />
            <Projects />
            <Journey />
            <Contact email={email} location={location} name={name} linkedin={linkedin} instagram={instagram} github={github} />
          </div>
        </div>
      </main>
      <Guestbook />
      <Mascots />
    </div>
  )
}

export const args = {
  name: 'Julio Yetna',
  role: 'Développeur full-stack',
  location: 'Douala, CM',
  email: 'juliodifo155@gmail.com',
  available: true,
  linkedin: 'https://www.linkedin.com/in/julio-yetna-5676a331a',
  instagram: '',
  github: 'https://github.com/junioryetna',
}

export const argTypes = {
  name: { control: 'text' },
  role: { control: 'text' },
  location: { control: 'text' },
  email: { control: 'text' },
  available: { control: 'boolean' },
  linkedin: { control: 'text' },
  instagram: { control: 'text' },
  github: { control: 'text' },
}

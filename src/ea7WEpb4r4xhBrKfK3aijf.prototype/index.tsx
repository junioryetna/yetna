import React from 'react'

import Accueil from '../se6HLPwiaqyrv5ckEauzbR.frame'

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const args = {
  available: true,
}

export const argTypes = {
  available: { control: 'boolean' },
}

type Props = Partial<typeof args> & { start?: string }

export default function Portfolio(props: Props) {
  const { available } = { ...args, ...props }
  return <Accueil available={available} />
}

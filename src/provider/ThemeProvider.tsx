'use client'

import { createTheme, ThemeProvider } from '@mui/material/styles'
import { deDE, enUS } from '@mui/material/locale'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { de as dateFnsDe, enUS as dateFnsEn } from 'date-fns/locale'

interface CustomThemeProviderProps {
	locale: string
	children: React.ReactNode
}

export default function CustomThemeProvider({ locale, children }: CustomThemeProviderProps) {
	// Create the localized theme on the client side
	const localizedTheme = createTheme(locale === 'en' ? enUS : deDE)

	return (
		<ThemeProvider theme={localizedTheme}>
			<LocalizationProvider
				dateAdapter={AdapterDateFns}
				adapterLocale={locale === 'en' ? dateFnsEn : dateFnsDe}
			>
				{children}
			</LocalizationProvider>
		</ThemeProvider>
	)
}

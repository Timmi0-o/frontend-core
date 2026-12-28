const copyWithTextareaFallback = (text: string): boolean => {
	if (typeof document === 'undefined') {
		return false
	}

	const textarea = document.createElement('textarea')
	textarea.value = text
	textarea.setAttribute('readonly', '')
	textarea.style.position = 'fixed'
	textarea.style.top = '0'
	textarea.style.opacity = '0'
	document.body.appendChild(textarea)
	textarea.select()

	let isCopied = false

	try {
		isCopied = document.execCommand('copy')
	} catch {
		isCopied = false
	}

	textarea.remove()

	return isCopied
}

/**
 * Копирует текст в буфер обмена через `navigator.clipboard`,
 * а если он недоступен (не-secure контекст, отказ в доступе) — через скрытый `textarea`.
 */
export const copyTextToClipboard = async (text: string): Promise<boolean> => {
	if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
		try {
			await navigator.clipboard.writeText(text)
			return true
		} catch {
			return copyWithTextareaFallback(text)
		}
	}

	return copyWithTextareaFallback(text)
}

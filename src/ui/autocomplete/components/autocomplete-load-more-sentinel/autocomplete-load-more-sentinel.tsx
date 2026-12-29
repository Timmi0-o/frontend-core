'use client'

import { useEffect, useRef, type ReactElement, type RefObject } from 'react'

import { Spinner } from '@/ui/spinner/spinner'

import { useAutocompleteContext } from '../../context/autocomplete-context'

export interface IAutocompleteLoadMoreSentinelProps {
	listRef: RefObject<HTMLDivElement | null>
}

const LOAD_MORE_ROOT_MARGIN = '48px'

export const AutocompleteLoadMoreSentinel = ({
	listRef,
}: IAutocompleteLoadMoreSentinelProps): ReactElement | null => {
	const { hasLoadMore, isLoadingMore, onLoadMore } = useAutocompleteContext()
	const sentinelRef = useRef<HTMLDivElement | null>(null)
	const isInFlightRef = useRef(false)
	const onLoadMoreRef = useRef(onLoadMore)

	useEffect(() => {
		onLoadMoreRef.current = onLoadMore
	}, [onLoadMore])

	useEffect(() => {
		if (!isLoadingMore) {
			isInFlightRef.current = false
		}
	}, [isLoadingMore])

	useEffect(() => {
		if (!hasLoadMore || isLoadingMore || !onLoadMoreRef.current) {
			return
		}

		const sentinel = sentinelRef.current
		const root = listRef.current
		if (!sentinel || !root) {
			return
		}

		const triggerLoadMore = (): void => {
			if (isInFlightRef.current || !onLoadMoreRef.current) {
				return
			}
			isInFlightRef.current = true
			void Promise.resolve(onLoadMoreRef.current()).finally(() => {
				isInFlightRef.current = false
			})
		}

		if (typeof IntersectionObserver !== 'undefined') {
			const observer = new IntersectionObserver(
				(entries) => {
					if (entries.some((entry) => entry.isIntersecting)) {
						triggerLoadMore()
					}
				},
				{
					root,
					rootMargin: LOAD_MORE_ROOT_MARGIN,
				},
			)
			observer.observe(sentinel)

			return () => {
				observer.disconnect()
			}
		}

		const handleScroll = (): void => {
			const distanceToBottom = root.scrollHeight - root.scrollTop - root.clientHeight
			if (distanceToBottom <= 48) {
				triggerLoadMore()
			}
		}

		root.addEventListener('scroll', handleScroll, { passive: true })
		return () => {
			root.removeEventListener('scroll', handleScroll)
		}
	}, [hasLoadMore, isLoadingMore, listRef])

	if (isLoadingMore) {
		return (
			<div data-slot="autocomplete-load-more" className="fc-autocomplete-load-more">
				<Spinner size="sm" />
			</div>
		)
	}

	if (!hasLoadMore || !onLoadMore) {
		return null
	}

	return (
		<div
			ref={sentinelRef}
			data-slot="autocomplete-load-more-sentinel"
			className="fc-autocomplete-load-more-sentinel"
			aria-hidden="true"
		/>
	)
}

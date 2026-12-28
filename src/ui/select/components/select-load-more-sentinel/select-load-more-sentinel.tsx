'use client'

import { useEffect, useRef, type ReactElement, type RefObject } from 'react'

import { Spinner } from '@/ui/spinner/spinner'

import { useSelectInteraction } from '../../context/select-context'

export interface ISelectLoadMoreSentinelProps {
	listRef: RefObject<HTMLDivElement | null>
}

const LOAD_MORE_ROOT_MARGIN = '48px'

export const SelectLoadMoreSentinel = ({
	listRef,
}: ISelectLoadMoreSentinelProps): ReactElement | null => {
	const { hasLoadMore, isLoadingMore, onLoadMore } = useSelectInteraction()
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
			<div data-slot="select-load-more" className="fc-select-load-more">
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
			data-slot="select-load-more-sentinel"
			className="fc-select-load-more-sentinel"
			aria-hidden="true"
		/>
	)
}

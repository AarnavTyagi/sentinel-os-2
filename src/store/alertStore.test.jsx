import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { useAlertStore, selectUnreadCount } from './alertStore'
import { getStorage } from '@/utils/storage'

const sample = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]

beforeEach(() => {
  localStorage.clear()
  useAlertStore.setState({ alerts: sample, readIds: [] })
})

describe('alertStore', () => {
  it('counts unread alerts', () => {
    expect(selectUnreadCount(useAlertStore.getState())).toBe(3)
  })

  it('markRead marks one alert and saves it', () => {
    useAlertStore.getState().markRead('a')
    expect(useAlertStore.getState().readIds).toEqual(['a'])
    expect(getStorage('sentinel_alerts_read')).toEqual(['a'])
    expect(selectUnreadCount(useAlertStore.getState())).toBe(2)
  })

  it('markRead does not add the same alert twice', () => {
    useAlertStore.getState().markRead('a')
    useAlertStore.getState().markRead('a')
    expect(useAlertStore.getState().readIds).toEqual(['a'])
  })

  it('markAllRead marks every alert', () => {
    useAlertStore.getState().markAllRead()
    expect(selectUnreadCount(useAlertStore.getState())).toBe(0)
  })

  it('shares one state between separate components', () => {
    function Badge() {
      const count = useAlertStore(selectUnreadCount)
      return <span data-testid="badge">{count}</span>
    }
    function ReadAllButton() {
      const markAllRead = useAlertStore((s) => s.markAllRead)
      return <button onClick={markAllRead}>Read all</button>
    }

    render(
      <>
        <Badge />
        <ReadAllButton />
      </>
    )
    expect(screen.getByTestId('badge')).toHaveTextContent('3')
    fireEvent.click(screen.getByRole('button', { name: 'Read all' }))
    expect(screen.getByTestId('badge')).toHaveTextContent('0')
  })
})
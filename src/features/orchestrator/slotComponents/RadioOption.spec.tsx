import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { RadioOption } from './RadioOption'

describe('RadioOption', () => {
  it('renders the component with the correct label', () => {
    const label = 'Test Option'
    const { getByText } = render(
      <RadioOption id="radio-option" label={label} />,
    )
    expect(getByText(label)).toBeInTheDocument()
  })

  it('calls the onCheck handler when clicked and unchecked', () => {
    const onCheckMock = vi.fn()
    render(
      <RadioOption
        id="radio-option"
        label="Test Option"
        onCheck={onCheckMock}
      />,
    )
    const option = screen.getByRole('radio')
    fireEvent.click(option)
    expect(onCheckMock).toHaveBeenCalled()
  })

  it('calls the onUncheck handler when clicked and checked', () => {
    const onUncheckMock = vi.fn()
    render(
      <RadioOption
        id="radio-option"
        label="Test Option"
        onUncheck={onUncheckMock}
        checked
      />,
    )
    const option = screen.getByRole('radio')
    fireEvent.click(option)
    expect(onUncheckMock).toHaveBeenCalled()
  })

  it('does not call onUncheck if onUncheck is not provided, even if checked', () => {
    const onCheckMock = vi.fn()
    render(
      <RadioOption
        id="radio-option"
        label="Test Option"
        onCheck={onCheckMock}
        checked
      />,
    )
    const option = screen.getByRole('radio')
    fireEvent.click(option)
    expect(onCheckMock).not.toHaveBeenCalled()
  })

  it('sets the tabIndex to 0 when unchecked', () => {
    const { getByRole } = render(
      <RadioOption id="radio-option" label="Test Option" checked={false} />,
    )
    expect(getByRole('radio')).toHaveAttribute('tabIndex', '0')
  })

  it('sets the tabIndex to -1 when checked', () => {
    const { getByRole } = render(
      <RadioOption id="radio-option" label="Test Option" checked={true} />,
    )
    expect(getByRole('radio')).toHaveAttribute('tabIndex', '-1')
  })

  it('applies the disabled aria when disabled prop is present', () => {
    const { getByRole } = render(
      <RadioOption id="radio-option" label="Test Option" disabled />,
    )
    expect(getByRole('radio')).toHaveAttribute('aria-disabled')
  })

  it('applies the checked aria when checked prop is present', () => {
    const { getByRole } = render(
      <RadioOption id="radio-option" label="Test Option" checked={true} />,
    )
    expect(getByRole('radio')).toHaveAttribute('aria-checked', 'true')
  })

  it('calls the onKeyDown handler when a key is pressed', () => {
    const onKeyDownMock = vi.fn()
    render(
      <RadioOption
        id="radio-option"
        label="Test Option"
        onKeyDown={onKeyDownMock}
      />,
    )
    const option = screen.getByRole('radio')
    fireEvent.keyDown(option, { key: 'Enter', code: 'Enter' })
    expect(onKeyDownMock).toHaveBeenCalled()
  })

  it('renders the detail when checked', () => {
    const { getByText } = render(
      <RadioOption
        id="radio-option"
        label="Test Option"
        onDetailChange={() => {}}
        detailLabel="My detail"
        checked
      />,
    )
    expect(getByText('My detail')).toBeInTheDocument()
  })

  it('does not render the detail when unchecked', () => {
    const { queryByText } = render(
      <RadioOption
        id="radio-option"
        label="Test Option"
        onDetailChange={() => {}}
        detailLabel="My detail"
      />,
    )
    expect(queryByText('My detail')).toBeNull()
  })

  it('renders the details when unchecked with the detail always displayed attribute', () => {
    const { getByText } = render(
      <RadioOption
        id="radio-option"
        label="Test Option"
        onDetailChange={() => {}}
        detailLabel="My detail"
        detailAlwaysDisplayed
      />,
    )
    expect(getByText('My detail')).toBeInTheDocument()
  })
})

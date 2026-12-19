import { type KeyboardEventHandler, useRef } from 'react'

import { mergeClassNames } from '@base-ui/react'
import { type LunaticSlotComponents, components } from '@inseefr/lunatic'

export const RadioOption: LunaticSlotComponents['RadioOption'] = (props) => {
  const {
    checked,
    disabled,
    onKeyDown,
    index,
    id,
    labelledBy,
    description,
    label,
    onDetailChange,
    detailAlwaysDisplayed,
    detailLabel,
    detailMaxLength,
    detailValue,
    onCheck,
    onUncheck,
  } = props

  const divEl = useRef<HTMLDivElement>(null)
  const hasDetail = !!onDetailChange

  const onClickOption = () => {
    if (checked) {
      onUncheck?.()
    } else {
      onCheck?.()
    }
  }
  const handleKeyDown: KeyboardEventHandler<HTMLDivElement> = (e) => {
    onKeyDown?.({ key: e.key, index: index ?? -1 })
    divEl.current?.blur()
  }
  return (
    <div className="lunatic-input-checkbox-wrapper">
      <div
        id={id}
        role="radio"
        aria-disabled={disabled}
        className={mergeClassNames(
          'lunatic-input-checkbox',
          'lunatic-input-radio',
        )}
        aria-checked={checked}
        tabIndex={checked ? -1 : 0}
        onClick={onClickOption}
        onKeyDown={handleKeyDown}
        aria-labelledby={labelledBy}
        ref={divEl}
      >
        <div className="lunatic-input-checkbox__icon" />
        <label id={labelledBy} htmlFor={id} className="lunatic-label">
          {label}
          <span className="label-description">{description}</span>
        </label>
      </div>
      {hasDetail && (checked || detailAlwaysDisplayed) && (
        <components.Input
          id="detailId"
          label={detailLabel ?? 'Précisez :'}
          value={typeof detailValue === 'string' ? detailValue : ''}
          maxLength={detailMaxLength}
          /* issue in type of Lunatic */
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          /* @ts-expect-error */
          onChange={onDetailChange}
          disabled={disabled}
          autoFocus
        />
      )}
    </div>
  )
}

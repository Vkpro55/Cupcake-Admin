import { styles } from './CheckboxGroup.Styles'
import type { CheckboxGroupProps } from './CheckboxGroup.Types'

export function CheckboxGroup<T extends string>({
  options,
  value,
  onChange,
}: CheckboxGroupProps<T>) {
  function toggle(option: T, isChecked: boolean) {
    onChange(
      isChecked
        ? options.filter((o) => o === option || value.includes(o))
        : value.filter((v) => v !== option),
    )
  }

  return (
    <div className={styles.root}>
      {options.map((option) => (
        <label key={option} className={styles.option}>
          <input
            type="checkbox"
            checked={value.includes(option)}
            onChange={(event) => {
              toggle(option, event.target.checked)
            }}
            className={styles.checkbox}
          />
          {option}
        </label>
      ))}
    </div>
  )
}

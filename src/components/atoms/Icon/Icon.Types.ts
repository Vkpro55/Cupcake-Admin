/** Every icon the app draws. Add a name here and an entry in Icon's map; nowhere else. */
export type IconName =
  | 'ban'
  | 'check'
  | 'chevronDown'
  | 'chevronLeft'
  | 'chevronRight'
  | 'ellipsis'
  | 'navSearch'
  | 'navUsers'
  | 'pause'
  | 'play'
  | 'search'
  | 'trash'
  | 'verified'

export type IconSize = 'sm' | 'md' | 'lg'

export interface IconProps {
  name: IconName
  /** sm 12px, md 14px, lg 16px. Defaults to md. */
  size?: IconSize
  /** Names the icon for screen readers (role="img"). Leave it out when the icon is decorative. */
  label?: string
}

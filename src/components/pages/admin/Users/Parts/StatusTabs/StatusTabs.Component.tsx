/**
 * Layer: pages > admin/Users > Parts/StatusTabs
 * Purpose: All Users plus one tab per user status
 * Used by: Users
 * TODO: read the pressed tab from the URL state
 */

import { SegmentedControl } from '@/components/molecules'
import { STATUS_TABS } from '@/utils/UserStatus'

const OPTIONS = STATUS_TABS.map((tab) => ({ value: tab.id, label: tab.label }))

export function StatusTabs() {
  return (
    <SegmentedControl
      options={OPTIONS}
      // TODO: read the pressed tab from the URL state; until then Active is always pressed.
      value="active"
      onChange={() => undefined}
      aria-label="Status"
    />
  )
}

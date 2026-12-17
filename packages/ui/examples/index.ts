import type { ComponentType } from 'react'
import ButtonVariantsExample from './button/button-variants'
import ButtonSizesAndStatesExample from './button/button-sizes-and-states'
import IconButtonShapesExample from './icon-button/icon-button-shapes'
import BadgeCountsExample from './badge/badge-counts'
import StatusChipOutlineSolidExample from './status-chip/status-chip-outline-solid'
import StatusChipSoftExample from './status-chip/status-chip-soft'
import DeltaDirectionsExample from './delta/delta-directions'
import AvatarPeopleAndEntitiesExample from './avatar/avatar-people-and-entities'
import TextFieldStatesExample from './text-field/text-field-states'
import TextareaCounterExample from './textarea/textarea-counter'
import CheckboxStatesExample from './checkbox/checkbox-states'
import SwitchSettingsExample from './switch/switch-settings'
import SegmentedControlFilterExample from './segmented-control/segmented-control-filter'
import TabsUnderlineExample from './tabs/tabs-underline'
import TabsPillExample from './tabs/tabs-pill'
import AlertTonesExample from './alert/alert-tones'
import CardMetricTrayExample from './card/card-metric-tray'
import ProgressBarBudgetExample from './progress-bar/progress-bar-budget'
import SpinnerSizesExample from './spinner/spinner-sizes'
import SkeletonRowExample from './skeleton/skeleton-row'

/** Every runnable example, keyed by example ID. The registry reads the same files for its code samples. */
export const examples: Record<string, ComponentType> = {
  'button-variants': ButtonVariantsExample,
  'button-sizes-and-states': ButtonSizesAndStatesExample,
  'icon-button-shapes': IconButtonShapesExample,
  'badge-counts': BadgeCountsExample,
  'status-chip-outline-solid': StatusChipOutlineSolidExample,
  'status-chip-soft': StatusChipSoftExample,
  'delta-directions': DeltaDirectionsExample,
  'avatar-people-and-entities': AvatarPeopleAndEntitiesExample,
  'text-field-states': TextFieldStatesExample,
  'textarea-counter': TextareaCounterExample,
  'checkbox-states': CheckboxStatesExample,
  'switch-settings': SwitchSettingsExample,
  'segmented-control-filter': SegmentedControlFilterExample,
  'tabs-underline': TabsUnderlineExample,
  'tabs-pill': TabsPillExample,
  'alert-tones': AlertTonesExample,
  'card-metric-tray': CardMetricTrayExample,
  'progress-bar-budget': ProgressBarBudgetExample,
  'spinner-sizes': SpinnerSizesExample,
  'skeleton-row': SkeletonRowExample,
}

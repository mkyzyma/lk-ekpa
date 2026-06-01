<script setup lang="ts">
import TabType from 'src/types/TabType'
import { useRouter } from 'vue-router'

interface Props {
  tab: TabType,
  activeRoute: string
}

const { tab, activeRoute } = defineProps<Props>()

const router = useRouter()

</script>

<template>
  <span
    class="tab-header q-px-sm q-py-sm q-mt-xs"
    :class="{'active-tab': activeRoute === tab.route.name || tab.child?.includes(activeRoute), 'with-badge': tab.badge > 0 }"
    :badge="tab.badge"
    @click="router.push(tab.route)"
  >
    {{ tab.displayName }}
  </span>
</template>

<style lang="sass" scoped>
.tab-header
  cursor: pointer
  color: $secondary
  transition: box-shadow .5s
  &:hover:not(.active-tab)
    box-shadow: inset 0 -2px 0 $grey-4
  &.active-tab
    background: linear-gradient($grey-3, 78%, #b6b6b6)
    color: #000
    border-radius: 5px 5px 0px 0px
    background-size: 100% 200%
    transition: background .5s
    background-position: 100% 100%
  &.with-badge
    position: relative
    &::after
      content: attr(badge)
      display: block
      width: auto
      height: 1rem
      background: $primary
      position: absolute
      top: -.2rem
      right: -.2rem
      color: #fff
      text-align: center
      font-weight: 500
      border-radius: 5px
      line-height: 1rem
      padding: 0 .3rem
      font-size: .8rem
</style>
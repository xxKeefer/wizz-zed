<script setup lang="ts">
// CMYK theme showcase -- Vue 3 SFC.
import { computed, onMounted, ref, watch } from "vue";
import { store, type UserStore } from "./showcase";

interface Props {
  title: string;
  count?: number;
}

const props = withDefaults(defineProps<Props>(), {
  count: 0,
});

const emit = defineEmits<{
  (e: "select", id: number): void;
  (e: "close"): void;
}>();

const query = ref("");
const ids = ref<number[]>([1, 2, 3, 5, 8, 13]);
const isOpen = ref(true);

const filtered = computed(() =>
  ids.value.filter((id) => String(id).includes(query.value)),
);

watch(query, (next, prev) => {
  if (next !== prev) console.log(`query: "${next}"`);
});

onMounted(async () => {
  await store.load(props.count ?? 1);
});

function choose(id: number): void {
  emit("select", id);
  isOpen.value = false;
}
</script>

<template>
  <section v-if="isOpen" class="panel" :data-count="filtered.length">
    <header>
      <h1>{{ title }}</h1>
      <button type="button" @click="emit('close')">close</button>
    </header>

    <input
      v-model="query"
      placeholder="filter ids..."
      aria-label="filter"
    />

    <ul>
      <li
        v-for="id in filtered"
        :key="id"
        :class="{ active: id === props.count }"
        @click="choose(id)"
      >
        #{{ id }} &mdash; user
      </li>
    </ul>

    <p v-else>No matches for "{{ query }}"</p>
  </section>
</template>

<style scoped>
.panel {
  --gap: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: var(--gap);
  padding: 1rem;
  background: #0a0a0f;
  color: #e8e0f0;
  border: 1px solid #2e2e44;
}

.panel li.active {
  color: #ff2e97;
  font-weight: 700;
}
</style>

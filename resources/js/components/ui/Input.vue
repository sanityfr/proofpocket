<script setup lang="ts">
import { computed } from "vue";
import type { Input } from "@/types";

const props = withDefaults(defineProps<Input>(), {
    modelValue: "",
    type: "text",
    disabled: false,
    required: false,
});

const emit = defineEmits<{
    "update:modelValue": [value: string];
}>();

const inputId = computed(
    () => props.id || `input-${Math.random().toString(36).slice(2, 9)}`,
);
</script>

<template>
    <div class="flex w-full flex-col gap-1.5">
        <label
            v-if="label"
            :for="inputId"
            class="text-sm font-medium text-foreground"
        >
            {{ label }}
            <span v-if="required" class="text-destructive">*</span>
        </label>

        <input
            :id="inputId"
            :type="type"
            :value="modelValue"
            :placeholder="placeholder"
            :disabled="disabled"
            :required="required"
            @input="
                emit(
                    'update:modelValue',
                    ($event.target as HTMLInputElement).value,
                )
            "
            :class="[
                'min-h-11 w-full rounded-md border px-3.5 py-2.5 font-sans text-sm text-foreground outline-none transition-all placeholder:text-muted',
                'focus:border-primary focus:ring-primary/10',
                'disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60',
                error
                    ? 'border-destructive focus:border-destructive focus:ring-destructive/10'
                    : 'border-border',
            ]"
        />

        <p v-if="error" class="text-xs text-destructive">
            {{ error }}
        </p>
    </div>
</template>

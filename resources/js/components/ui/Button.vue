<script setup lang="ts">
import { LoaderCircle } from "lucide-vue-next";
import type { Button } from "@/types";

withDefaults(defineProps<Button>(), {
    variant: "primary",
    size: "md",
    type: "button",
    disabled: false,
    loading: false,
    fullWidth: false,
});
</script>

<template>
    <button
        :type="type"
        :disabled="disabled || loading"
        :class="[
            'inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer',

            {
                'min-h-9 px-3.5 text-xs': size === 'sm',
                'min-h-11 px-4.5 text-sm': size === 'md',
                'min-h-12 px-5.5 text-[15px]': size === 'lg',

                'w-full': fullWidth,
            },

            {
                'bg-primary text-white hover:bg-primary-hover':
                    variant === 'primary',

                'border border-primary bg-white text-primary hover:bg-primary-light':
                    variant === 'secondary',

                'border border-destructive bg-destructive-light text-destructive hover:bg-destructive/15':
                    variant === 'danger',

                'border border-secondary-hover bg-secondary text-foreground hover:bg-secondary-hover':
                    variant === 'stamp',
            },
        ]"
    >
        <LoaderCircle v-if="loading" :size="18" class="animate-spin" />

        <slot v-else />
    </button>
</template>

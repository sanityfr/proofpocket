<script setup lang="ts">
import { ref } from "vue";
import { useForm } from "@inertiajs/vue3";
import {
    Package,
    Eye,
    EyeOff,
    CircleCheck,
    Lock,
    ArrowRight,
} from "lucide-vue-next";
import type { Login } from "@/types";
import Auth from "@/layout/Auth.vue";
import AppButton from "@/components/ui/Button.vue";
import AppInput from "@/components/ui/Input.vue";
import { route } from "ziggy-js";

const showPassword = ref<boolean>(false);

const form = useForm<Login>({
    email: "",
    password: "",
    rememberMe: false,
});

function handleLogin() {}
</script>

<template>
    <Auth>
        <div class="bg-white rounded-lg border border-gray-200 p-6">
            <!-- Card Heading -->
            <div class="mb-4">
                <div class="flex items-center gap-1.5">
                    <Package class="text-secondary-dark h-3.5 w-3.5" />
                    <span
                        class="text-[10px] font-mono font-bold tracking-widest text-secondary-dark"
                    >
                        AUTHENTICATION
                    </span>
                </div>

                <h1
                    class="font-serif text-[27px] leading-tight font-bold tracking-tight text-primary"
                >
                    Welcome back to ProofPocket
                </h1>

                <p class="text-sm text-gray-700 leading-5.25">
                    Sign in to manage your inspection logs, dispatch field
                    reports, and track instant WhatsApp approvals.
                </p>
            </div>

            <!-- Google Button -->
            <button
                type="button"
                class="w-full h-9.75 border border-gray-300 rounded-md flex items-center justify-center gap-2 hover:bg-gray-50 transition text-xs font-semibold tracking-wide cursor-pointer"
            >
                <!-- Google Logo -->
                <svg class="w-5 h-5" viewBox="0 0 48 48">
                    <path
                        fill="#FFC107"
                        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
                    />
                    <path
                        fill="#34A853"
                        d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3C9.2 39.6 16 44 24 44Z"
                    />
                    <path
                        fill="#4285F4"
                        d="M12.6 27.7a12 12 0 0 1 0-7.4V15H5.8a20 20 0 0 0 0 18l6.8-5.3Z"
                    />
                    <path
                        fill="#EA4335"
                        d="M24 11.9c3 0 5.6 1 7.7 3l5.8-5.8C34 5.7 29.4 4 24 4 16 4 9.2 8.4 5.8 15l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z"
                    />
                </svg>

                CONTINUE WITH GOOGLE
            </button>

            <!-- Divider -->
            <div class="flex items-center gap-2 my-4">
                <div
                    class="flex-1 border-t border-dashed border-[#c7d0cd]"
                ></div>
                <span
                    class="font-mono text-[10px] tracking-widest text-gray-700 font-bold whitespace-nowrap"
                >
                    OR SIGN IN WITH EMAIL
                </span>
                <div
                    class="flex-1 border-t border-dashed border-[#c7d0cd]"
                ></div>
            </div>

            <!-- Login Form -->
            <form @submit.prevent="handleLogin" class="space-y-5">
                <!-- Email -->
                <div class="space-y-2">
                    <label for="email" class="text-label">
                        WORK EMAIL ADDRESS
                    </label>

                    <div class="relative">
                        <AppInput
                            type="email"
                            :modelValue="form.email"
                            required
                            :error="form.errors.email"
                        />
                        <CircleCheck
                            v-if="form.email && !form.errors.email"
                            class="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
                        />
                    </div>
                </div>

                <!-- Password -->
                <div>
                    <label for="password" class="text-label"> PASSWORD </label>

                    <div class="relative">
                        <AppInput
                            :type="!showPassword ? 'password' : 'text'"
                            v-model="form.password"
                            required
                            :error="form.errors.password"
                        />

                        <button
                            type="button"
                            @click="showPassword = !showPassword"
                            class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-primary-hover"
                            aria-label="Toggle password visibility"
                        >
                            <EyeOff
                                v-if="showPassword"
                                class="h-4 w-4 text-primary"
                            />
                            <Eye v-else class="h-4 w-4 text-primary" />
                        </button>
                    </div>
                </div>

                <!-- Remember Device and Forgot Password -->
                <div class="flex items-center justify-between gap-3 text-xs">
                    <label
                        class="flex items-center gap-2 text-gray-700 cursor-pointer"
                    >
                        <input
                            v-model="form.rememberMe"
                            type="checkbox"
                            class="w-3.5 h-3.5 accent-primary cursor-pointer"
                        />
                        Trust device for 30 days
                    </label>

                    <a
                        href="/forgot-password"
                        class="text-primary font-semibold hover:underline whitespace-nowrap"
                    >
                        Forgot Password?
                    </a>
                </div>

                <!-- Submit  -->
                <AppButton
                    type="submit"
                    fullWidth
                    :loading="form.processing"
                    :disabled="form.processing"
                >
                    <Lock :size="17" :class="{ hidden: form.processing }" />
                    SIGN IN
                    <ArrowRight :size="17" />
                </AppButton>
            </form>

            <!-- Register -->
            <p class="text-center text-sm text-gray-700 mt-6">
                Don't have a ProofPocket account?

                <a
                    :href="route('register.show')"
                    class="font-semibold text-secondary hover:underline ml-1"
                >
                    Register business
                </a>
            </p>
        </div>
    </Auth>
</template>

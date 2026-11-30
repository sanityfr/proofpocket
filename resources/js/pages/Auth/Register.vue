<script setup lang="ts">
import { ref, computed } from "vue";
import { useForm } from "@inertiajs/vue3";
import {
    UserRound,
    Building2,
    Mail,
    Eye,
    EyeOff,
    ArrowRight,
    AlertCircle,
    Gavel,
    Lock,
} from "lucide-vue-next";
import Auth from "@/layout/Auth.vue";
import AppInput from "@/components/ui/Input.vue";
import AppButton from "@/components/ui/Button.vue";
import { route } from "ziggy-js";

const fullName = ref<string>("");
const businessName = ref<string>("");
const email = ref<string>("");
const password = ref<string>("");
const confirmPassword = ref<string>("");

const showPassword = ref<boolean>(false);
const showConfirmPassword = ref<boolean>(false);

const passwordStrength = computed(() => {
    let score = 0;

    if (password.value.length >= 8) score++;
    if (/[A-Z]/.test(password.value)) score++;
    if (/[0-9]/.test(password.value)) score++;
    if (/[^A-Za-z0-9]/.test(password.value)) score++;

    return score;
});

const passwordsMatch = computed(() => {
    return (
        confirmPassword.value.length > 0 &&
        password.value === confirmPassword.value
    );
});

const canSubmit = computed(() => {
    return (
        fullName.value.trim() &&
        businessName.value.trim() &&
        email.value.trim() &&
        password.value.length >= 8 &&
        passwordsMatch.value
    );
});

const form = useForm({
    fullName: fullName.value,
    businessName: businessName.value,
    email: email.value,
    password: password.value,
});

function handleRegister() {
    if (!canSubmit.value) return;
}
</script>

<template>
    <Auth>
        <!-- Registration Form -->
        <div class="bg-white rounded-lg border border-gray-200 p-6 mt-4">
            <!-- Card Heading -->
            <div class="mb-4">
                <h1
                    class="font-serif text-[27px] leading-tight font-bold tracking-tight text-primary"
                >
                    Create your field account
                </h1>

                <p class="text-sm text-gray-700 leading-5.25">
                    Start documenting jobs, collecting photo proof, and getting
                    instant customer sign-offs.
                </p>
            </div>

            <form @submit.prevent="handleRegister" class="space-y-4">
                <!-- Name and Business -->
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div class="space-y-2">
                        <label for="fullName" class="text-label uppercase">
                            owner fullname
                        </label>

                        <div class="relative">
                            <AppInput
                                type="text"
                                :modelValue="form.fullName"
                                required
                                placeholder="Your full name"
                                :error="form.errors.fullName"
                            />
                            <UserRound
                                :size="17"
                                v-if="form.fullName && !form.errors.fullName"
                                class="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
                            />
                        </div>
                    </div>

                    <div class="space-y-2">
                        <label for="businessName" class="text-label uppercase">
                            Business Field
                        </label>

                        <div class="relative">
                            <AppInput
                                type="text"
                                :modelValue="form.businessName"
                                required
                                placeholder="Business name"
                                :error="form.errors.businessName"
                            />
                            <Building2
                                :size="17"
                                v-if="
                                    form.businessName &&
                                    !form.errors.businessName
                                "
                                class="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
                            />
                        </div>
                    </div>
                </div>

                <!-- Email -->
                <div class="space-y-2">
                    <label for="email" class="text-label uppercase">
                        Work email address
                    </label>

                    <div class="relative">
                        <AppInput
                            type="email"
                            :modelValue="form.email"
                            placeholder="you@business.com"
                            required
                            :error="form.errors.email"
                        />
                        <Mail
                            :size="17"
                            v-if="form.email && !form.errors.email"
                            class="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
                        />
                    </div>
                </div>

                <!-- Password -->
                <div>
                    <label for="password" class="text-label uppercase">
                        password
                    </label>

                    <div class="relative">
                        <AppInput
                            :type="!showPassword ? 'password' : 'text'"
                            v-model="form.password"
                            placeholder="Create a password"
                            required
                            :error="form.errors.password"
                        />

                        <button
                            type="button"
                            @click="showPassword = !showPassword"
                            class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-primary-hover"
                            aria-label="Toggle password visibility"
                        >
                            <Eye
                                v-if="!showPassword"
                                :size="17"
                                class="text-primary"
                            />
                            <EyeOff v-else :size="17" class="text-primary" />
                        </button>
                    </div>

                    <!-- Password Strength -->
                    <div class="mt-2">
                        <div class="flex gap-1.5">
                            <div
                                v-for="n in 4"
                                :key="n"
                                class="h-1.5 flex-1 rounded-full transition-colors"
                                :class="
                                    passwordStrength >= n
                                        ? [
                                              'bg-[#f6b84e]',
                                              'bg-[#98700b]',
                                              'bg-[#00635a]',
                                              'bg-[#00635a]',
                                          ][n - 1]
                                        : 'bg-stone-200'
                                "
                            />
                        </div>

                        <p
                            class="mt-1.5 font-serif text-[10px] font-bold uppercase tracking-wide text-stone-600"
                        >
                            Strength:
                            <span
                                :class="
                                    passwordStrength >= 3
                                        ? 'text-[#00635a]'
                                        : 'text-stone-500'
                                "
                            >
                                {{
                                    passwordStrength === 0
                                        ? "Not entered"
                                        : passwordStrength <= 1
                                          ? "Weak"
                                          : passwordStrength <= 2
                                            ? "Fair"
                                            : passwordStrength === 3
                                              ? "Strong"
                                              : "Very strong"
                                }}
                            </span>
                        </p>
                    </div>
                </div>

                <!-- Confirm Password -->
                <div>
                    <div class="mb-1.5 flex items-center justify-between">
                        <label for="password" class="text-label uppercase">
                            confirm password
                        </label>

                        <span
                            v-if="confirmPassword"
                            class="font-serif text-[10px] font-bold uppercase"
                            :class="
                                passwordsMatch
                                    ? 'text-[#00635a]'
                                    : 'text-red-700'
                            "
                        >
                            {{
                                passwordsMatch
                                    ? "Passwords match"
                                    : "Mismatch detected"
                            }}
                        </span>
                    </div>

                    <div class="relative">
                        <AppInput
                            :type="!showConfirmPassword ? 'password' : 'text'"
                            v-model="confirmPassword"
                            placeholder="Confirm your password"
                            required
                            :error="form.errors.password"
                            :class="
                                confirmPassword && !passwordsMatch
                                    ? 'border-red-600 focus:ring-red-100'
                                    : 'border-transparent focus:border-[#00635a] focus:ring-[#00635a]/10'
                            "
                        />

                        <button
                            type="button"
                            @click="showConfirmPassword = !showConfirmPassword"
                            class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-primary-hover"
                            aria-label="Toggle password visibility"
                        >
                            <Eye
                                v-if="!showConfirmPassword"
                                :size="17"
                                class="text-primary"
                            />
                            <EyeOff v-else :size="17" class="text-primary" />
                        </button>
                    </div>

                    <p
                        v-if="confirmPassword && !passwordsMatch"
                        class="mt-1.5 flex items-center gap-1 font-serif text-xs text-red-700"
                    >
                        <AlertCircle :size="13" />
                        Passwords do not match. Please verify your entry.
                    </p>
                </div>

                <!-- Terms -->
                <div class="flex gap-2 rounded-md bg-surface p-3">
                    <Gavel class="mt-0.5 shrink-0 text-stone-500" :size="14" />

                    <p class="font-serif text-xs leading-relaxed text-gray-700">
                        By creating an account, you agree to ProofPocket's
                        <a
                            href="/terms"
                            class="font-bold text-primary underline"
                        >
                            Service Terms
                        </a>
                        and
                        <a
                            href="/security"
                            class="font-bold text-primary underline"
                        >
                            Cryptographic Audit Ledger standards.
                        </a>
                    </p>
                </div>

                <!-- Submit -->
                <AppButton
                    type="submit"
                    fullWidth
                    :loading="form.processing"
                    :disabled="form.processing"
                >
                    <Lock
                        class="w-4 h-4"
                        :class="{ hidden: form.processing }"
                    />
                    Create Business Account
                    <ArrowRight :size="17" />
                </AppButton>
            </form>

            <!-- Sign in -->
            <p class="mt-5 text-center font-serif text-sm text-stone-700">
                Already using ProofPocket?
                <a
                    :href="route('login.show')"
                    class="font-bold text-secondary hover:underline"
                >
                    Sign in here
                </a>
            </p>
        </div>
    </Auth>
</template>

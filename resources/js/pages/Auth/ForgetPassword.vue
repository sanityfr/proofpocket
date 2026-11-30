<script setup lang="ts">
import { ref, computed, onUnmounted } from "vue";
import Auth from "@/layout/Auth.vue";
import AppButton from "@/components/ui/Button.vue";
import AppInput from "@/components/ui/Input.vue";
import { route } from "ziggy-js";
import {
    ArrowLeft,
    MailPlus,
    ShieldCheck,
    Lock,
    ArrowRight,
    Check,
} from "lucide-vue-next";
import { useForm } from "@inertiajs/vue3";

const email = ref<string>("");
const linkSent = ref<boolean>(false);

// Countdown states
const challengeSeconds = ref(15 * 60);
const resendSeconds = ref(0);

let challengeInterval: ReturnType<typeof setInterval> | undefined;
let resendInterval: ReturnType<typeof setInterval> | undefined;

// masked email
const maskedEmail = computed(() => {
    const [name, domain] = email.value.split("@");

    if (!name || !domain) return email.value;

    return `${name.slice(0, 2)}***@${domain}`;
});

// Format seconds into MM:SS
function formatTime(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

const challengeTime = computed(() => formatTime(challengeSeconds.value));
const resendTime = computed(() => formatTime(resendSeconds.value));

// Start challenge countdown
function startChallengeCountdown() {
    clearInterval(challengeInterval);

    // challengeSeconds.value = 15 * 60;

    challengeInterval = setInterval(() => {
        if (challengeSeconds.value > 0) {
            challengeSeconds.value--;
        } else {
            clearInterval(challengeInterval);
        }
    }, 1000);
}

// Start resend countdown
function startResendCountdown() {
    clearInterval(resendInterval);

    resendSeconds.value = 54;

    resendInterval = setInterval(() => {
        if (resendSeconds.value > 0) {
            resendSeconds.value--;
        } else {
            clearInterval(resendInterval);
        }
    }, 1000);
}

const form = useForm({
    email: email.value,
});

// Send recovery link
async function sendResetLink() {
    if (!email.value || resendSeconds.value > 0) return;

    try {
        // Only start timers after successful response
        linkSent.value = true;

        startChallengeCountdown();
        startResendCountdown();
    } catch (error) {
        console.error("Failed to send recovery link:", error);
    } finally {
        // isLoading.value = false;
    }
}

// Resend recovery link
async function resendLink() {
    if (resendSeconds.value > 0) return;

    try {
        startChallengeCountdown();
        startResendCountdown();
    } catch (error) {
        console.error("Failed to resend recovery link:", error);
    } finally {
        // isLoading.value = false;
    }
}

// Clean up intervals when leaving the page
onUnmounted(() => {
    clearInterval(challengeInterval);
    clearInterval(resendInterval);
});
</script>

<template>
    <Auth>
        <!-- Back to login -->
        <a
            :href="route('login.show')"
            class="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wide text-primary transition hover:text-primary-hover"
        >
            <ArrowLeft :size="17" />
            Return to login
        </a>

        <!-- Heading -->
        <div class="my-2">
            <h1
                class="font-serif text-2xl sm:text-md font-bold tracking-tight text-foreground"
            >
                Reset your security key
            </h1>

            <p class="text-sm leading-relaxed text-foreground">
                Enter your registered business email and we'll send an instant
                one-time recovery link to your work inbox.
            </p>
        </div>

        <!-- Recovery Card -->
        <div class="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
            <form
                v-if="!linkSent"
                @submit.prevent="sendResetLink"
                class="space-y-4"
            >
                <!-- Email -->
                <div class="space-y-2">
                    <label for="email" class="text-label block">
                        WORK EMAIL ADDRESS
                    </label>

                    <div class="relative">
                        <AppInput
                            type="email"
                            v-model="email"
                            placeholder="you@business.com"
                            required
                            :error="form.errors.email"
                        />
                        <MailPlus
                            :size="17"
                            class="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
                        />
                    </div>

                    <!-- Email guidance -->
                    <p
                        class="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wide text-umber"
                    >
                        <ShieldCheck :size="17" class="text-primary" />

                        Enter a valid business email address
                    </p>
                </div>

                <!-- Submit button -->
                <AppButton
                    type="submit"
                    fullWidth
                    :loading="form.processing"
                    :disabled="form.processing"
                >
                    <Lock :size="17" :class="{ hidden: form.processing }" />
                    {{
                        form.processing
                            ? "Sending recovery link..."
                            : "Send Reset Link"
                    }}
                    <ArrowRight :size="17" />
                </AppButton>
            </form>

            <!-- Email dispatched notification -->
            <div
                v-if="linkSent"
                class="rounded-b-md bg-surface px-4 py-4 space-y-4"
            >
                <div class="flex gap-2">
                    <!-- Success icon -->
                    <div
                        class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-white"
                    >
                        <Check :size="17" />
                    </div>

                    <div class="space-y-2">
                        <h3 class="text-sm font-bold text-primary">
                            Check your company inbox
                        </h3>

                        <p class="text-xs leading-relaxed text-umber">
                            Recovery link dispatched to
                            <span class="font-bold text-ink">
                                {{ maskedEmail }}.
                            </span>
                            This link is time-locked and expires in 15 minutes.
                        </p>
                    </div>
                </div>

                <!-- Challenge timeout -->
                <div
                    class="flex items-center justify-between border-t border-dashed border-muted-foreground p-4"
                >
                    <span
                        class="font-mono text-[10px] font-bold uppercase tracking-widest text-foreground"
                    >
                        Challenge timeout
                    </span>

                    <span
                        class="font-mono text-xs font-bold text-secondary-dark"
                    >
                        {{ challengeTime }} REMAINING
                    </span>
                </div>
            </div>

            <!-- Resend link -->
            <div
                v-if="linkSent"
                class="flex flex-wrap items-center justify-between gap-2 px-1"
            >
                <span class="text-xs text-foreground">
                    Didn't receive the email?
                </span>

                <button
                    @click="resendLink"
                    :disabled="resendSeconds > 0"
                    type="button"
                    class="font-mono text-xs font-medium text-foreground transition hover:text-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                    ↻ Resend Link ({{ resendTime }}s)
                </button>
            </div>
        </div>
    </Auth>
</template>

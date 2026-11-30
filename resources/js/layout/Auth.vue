<script setup lang="ts"></script>

<template>
    <div class="flex h-screen overflow-hidden">
        <!-- LEFT: form  -->
        <section
            class="flex h-full w-full flex-col justify-between overflow-y-auto no-scrollbar bg-surface md:w-1/2"
        >
            <!-- Brand -->
            <header class="flex items-center gap-3 p-4">
                <div
                    class="grid size-10 place-items-center rounded-lg bg-primary text-white"
                >
                    <svg
                        class="size-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <rect x="3" y="4" width="18" height="17" rx="2" />
                        <path d="M8 2v4M16 2v4M3 9h18M9 15l2 2 4-4" />
                    </svg>
                </div>
                <div class="font-mono leading-tight">
                    <div
                        class="text-[13px] font-bold tracking-widest text-primary"
                    >
                        ****
                    </div>
                    <div
                        class="text-[10px] font-medium uppercase tracking-[0.12em] text-umber"
                    >
                        Field Audit Records
                    </div>
                </div>
            </header>

            <!-- Card -->
            <main class="px-8">
                <slot />
            </main>

            <!-- Footer -->
            <footer
                class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs font-medium uppercase tracking-widest p-4"
            >
                <span>&copy; ProofPocket Certified Systems Inc.</span>
                <nav class="flex items-center gap-3">
                    <a href="#" class="hover:text-primary-deep">Terms</a
                    ><span class="text-perforation">•</span>
                    <a href="#" class="hover:text-primary-deep">Security</a
                    ><span class="text-perforation">•</span>
                    <a href="#" class="hover:text-primary-deep">Support</a>
                </nav>
            </footer>
        </section>

        <!-- RIGHT: proof panel -->
        <aside
            class="w-1/2 h-screen relative hidden md:block shrink-0 overflow-hidden bg-primary"
            aria-hidden="false"
        >
            <!-- top right circle  -->
            <div
                class="absolute -right-24 -top-40 size-105 rounded-full bg-white/5"
            ></div>

            <div class="relative grid min-h-screen place-items-center px-12">
                <figure
                    class="max-w-135 flex flex-col items-center text-center space-y-4"
                >
                    <!-- Proof stamp -->
                    <div class="relative">
                        <div
                            class="relative flex items-center justify-center w-full h-48 bg-white/5 rounded-full"
                        >
                            <!-- Main seal -->
                            <div
                                class="relative flex items-center justify-center w-full h-48 aspect-square rounded-full border-2 border-dashed border-secondary-light"
                            >
                                <!-- Inner circle -->
                                <div
                                    class="absolute inset-[5%] rounded-full border-2 border-secondary-light/20"
                                ></div>

                                <!-- Content -->
                                <div
                                    class="relative z-10 flex flex-col items-center justify-center text-center gap-2 -rotate-2"
                                >
                                    <!-- Heading -->
                                    <h2
                                        class="text-secondary-light text-xs font-mono font-bold tracking-[0.12em] whitespace-nowrap"
                                    >
                                        PHYSICAL PROOF
                                    </h2>

                                    <!-- Verification icon -->
                                    <div class="h-10 w-10">
                                        <svg
                                            viewBox="0 0 100 100"
                                            fill="none"
                                            class="w-full h-full"
                                        >
                                            <path
                                                d="M79 30 A37 37 0 1 1 68 19"
                                                stroke="#f8e4df"
                                                stroke-width="7"
                                                stroke-linecap="round"
                                            />

                                            <path
                                                d="M25 51 L43 68 L85 19"
                                                stroke="#f8e4df"
                                                stroke-width="7"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                    </div>

                                    <!-- Timestamp -->
                                    <p
                                        class="text-secondary-light text-xs font-mono tracking-[0.08em] whitespace-nowrap"
                                    >
                                        TIMESTAMP VERIFIED
                                    </p>
                                </div>

                                <!-- Tamper sealed label -->
                                <div
                                    class="absolute -bottom-2 -right-5 rotate-[5deg] bg-secondary rounded-sm px-2 py-1 shadow-sm whitespace-nowrap z-20"
                                >
                                    <span
                                        class="font-mono text-sm tracking-[0.12em] font-semibold"
                                    >
                                        TAMPER SEALED
                                    </span>
                                </div>
                            </div>
                        </div>

                        <span
                            class="absolute -bottom-1 -right-2.5 -rotate-3 rounded-sm bg-saffron px-2 py-1 font-mono text-receipt-stamp uppercase text-ink shadow-stamp"
                        >
                            Tamper sealed
                        </span>
                    </div>

                    <blockquote
                        class="text-[30px] text-surface font-serif text-lg font-medium italic leading-[1.3] tracking-tight"
                    >
                        “ProofPocket eliminated our disputes over work
                        completion overnight. The stamped audit trail is
                        undeniable in the trade.”
                    </blockquote>

                    <div class="h-1 w-12 bg-secondary"></div>

                    <figcaption class="space-y-2">
                        <div class="text-headline-sm text-surface">
                            Marcus Vance
                        </div>
                        <div
                            class="text-sm uppercase tracking-wide text-surface-dim"
                        >
                            Field Operations Director, Atlas Industrial Services
                        </div>
                    </figcaption>
                </figure>
            </div>
        </aside>
    </div>
</template>

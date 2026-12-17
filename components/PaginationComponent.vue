<template>
    <nav
        v-if="totalPages > 1"
        :aria-label="ariaLabel"
        class="pagination-bar d-flex align-items-center justify-content-between w-100 mt-4 px-2"
    >
        <button
            type="button"
            class="pagination-arrow"
            :disabled="!canGoPrevious"
            aria-label="Previous"
            @click="changePage(currentPage - 1)"
        >
            <ChevronLeft size="24" />
        </button>

        <div class="pagination-numbers d-flex align-items-center justify-content-center">
            <button
                v-for="page in totalPages"
                :key="page"
                type="button"
                class="pagination-number"
                :class="{ active: page === currentPage }"
                :aria-current="page === currentPage ? 'page' : undefined"
                @click="changePage(page)"
            >
                {{ page }}
            </button>
        </div>

        <button
            type="button"
            class="pagination-arrow"
            :disabled="!canGoNext"
            aria-label="Next"
            @click="changePage(currentPage + 1)"
        >
            <ChevronRight size="24" />
        </button>
    </nav>
</template>

<script>
    import { ChevronLeft, ChevronRight } from 'lucide-vue-next';

    export default {
        name: 'PaginationComponent',
        components: {
            ChevronLeft,
            ChevronRight,
        },
        props: {
            currentPage: {
                type: Number,
                required: true,
            },
            totalPages: {
                type: Number,
                required: true,
            },
            hasPrevious: {
                type: Boolean,
                default: undefined,
            },
            hasNext: {
                type: Boolean,
                default: undefined,
            },
            ariaLabel: {
                type: String,
                default: 'Pagination',
            },
        },
        emits: ['page-change'],
        computed: {
            canGoPrevious() {
                return this.hasPrevious !== undefined
                    ? this.hasPrevious
                    : this.currentPage > 1;
            },
            canGoNext() {
                return this.hasNext !== undefined
                    ? this.hasNext
                    : this.currentPage < this.totalPages;
            },
        },
        methods: {
            changePage(page) {
                if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
                    this.$emit('page-change', page);
                }
            },
        },
    }
</script>

<style scoped>
.pagination-bar {
    user-select: none;
}

.pagination-numbers {
    gap: 2.5rem;
}

.pagination-number,
.pagination-arrow {
    background: transparent;
    border: none;
    padding: 0;
    color: #212529;
    cursor: pointer;
    line-height: 1;
    transition: opacity 0.15s ease;
}

.pagination-number {
    font-size: 1.15rem;
    font-weight: 400;
    opacity: 0.5;
}

.pagination-number:hover,
.pagination-arrow:hover:not(:disabled) {
    opacity: 1;
}

.pagination-number.active {
    font-weight: 700;
    opacity: 1;
    text-decoration: underline;
    text-underline-offset: 4px;
}

.pagination-arrow:disabled {
    opacity: 0.25;
    cursor: not-allowed;
}
</style>

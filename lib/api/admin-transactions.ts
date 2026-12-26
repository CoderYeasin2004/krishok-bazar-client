import { apiRequest } from "@/lib/core/http"
import type {
  AdminTransactionsApiResponse,
  AdminTransactionApiDto,
} from "@/lib/types/admin-transactions"

const PAYMENTS_PATH = "/api/v1/payments"

type FetchAdminTransactionsParams = {
  status?: string | null
}

async function fetchAdminTransactions({
  status,
}: FetchAdminTransactionsParams = {}) {
  return apiRequest<AdminTransactionsApiResponse>(PAYMENTS_PATH, {
    method: "GET",
    query: {
      status: status ?? undefined,
    },
  })
}

export type { AdminTransactionApiDto }
export { fetchAdminTransactions, type FetchAdminTransactionsParams }

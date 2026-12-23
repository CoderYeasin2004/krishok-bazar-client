"use server"

import { revalidatePath } from "next/cache"

async function retryPublicBatches() {
  revalidatePath("/harvest-batches")
}

export { retryPublicBatches }

import { OperatorBatchDetails } from "./_components/operator-batch-details"

export default async function OperatorBatchDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return <OperatorBatchDetails batchId={id} />
}

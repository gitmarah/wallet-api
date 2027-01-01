export const toWalletResponse = (row: any) => {
  return {
    id: row.id,
    owner: row.owner,
    balance: Number(row.balance),
    createdAt: row.created_at,
  }
}
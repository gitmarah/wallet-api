import z from "zod";

export const createWalletSchema = z.strictObject({
  owner: z.string().trim().nonempty().max(100).nonoptional()
});

type CreateWalletDto = z.infer<typeof createWalletSchema>;

export default CreateWalletDto;